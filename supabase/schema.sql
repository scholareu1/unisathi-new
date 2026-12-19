-- ==============================================================================
-- UNIKHOJ — PRODUCTION-READY SUPABASE DATABASE SCHEMA & RLS MIGRATION
-- Project URL: https://yjyhqqiqoumnhfemifrw.supabase.co
-- Custom SMTP Sender (SendGrid): contact@unikhoj.com (smtp.sendgrid.net:587)
-- ==============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- TABLE 1: students_profile
-- Stores authenticated student profiles synced with auth.users
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.students_profile (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    country TEXT DEFAULT 'Nepal',
    city_in_nepal TEXT DEFAULT 'Kathmandu',
    address TEXT DEFAULT 'Kathmandu, Nepal',
    qualification TEXT DEFAULT 'Class 12 / +2',
    course_interest TEXT DEFAULT 'Undergraduate Program',
    stream TEXT DEFAULT 'Engineering',
    marks_percentage NUMERIC(5, 2),
    budget NUMERIC(12, 2),
    target_degree TEXT,
    hostel_required BOOLEAN DEFAULT TRUE,
    role TEXT DEFAULT 'student' CHECK (role IN ('student', 'counselor', 'admin')),
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.students_profile ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Students can view own profile" ON public.students_profile;
DROP POLICY IF EXISTS "students_profile_select_own_or_admin" ON public.students_profile;
CREATE POLICY "students_profile_select_own_or_admin"
    ON public.students_profile FOR SELECT
    USING (auth.uid() = id OR auth.role() = 'service_role');

DROP POLICY IF EXISTS "Students can insert own profile" ON public.students_profile;
DROP POLICY IF EXISTS "students_profile_insert_own" ON public.students_profile;
CREATE POLICY "students_profile_insert_own"
    ON public.students_profile FOR INSERT
    WITH CHECK (
        auth.uid() = id
        AND COALESCE(role, 'student') = 'student'
        AND COALESCE(is_verified, FALSE) = FALSE
    );

DROP POLICY IF EXISTS "Students can update own profile" ON public.students_profile;
DROP POLICY IF EXISTS "students_profile_update_own_or_admin" ON public.students_profile;
CREATE POLICY "students_profile_update_own_or_admin"
    ON public.students_profile FOR UPDATE
    USING (auth.uid() = id OR auth.role() = 'service_role')
    WITH CHECK (auth.uid() = id OR auth.role() = 'service_role');

-- Helper for admin/service_role checks
CREATE OR REPLACE FUNCTION public.is_admin_or_service_role()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT
        auth.role() = 'service_role'
        OR EXISTS (
            SELECT 1 FROM public.students_profile sp
            WHERE sp.id = auth.uid() AND sp.role IN ('admin', 'counselor')
        );
$$;

-- Automatically create/sync students_profile row when a new user signs up via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.students_profile (
        id,
        full_name,
        email,
        phone,
        city_in_nepal,
        address,
        qualification,
        course_interest,
        role,
        is_verified
    )
    VALUES (
        NEW.id,
        COALESCE(NULLIF(trim(NEW.raw_user_meta_data->>'full_name'), ''), split_part(NEW.email, '@', 1)),
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'phone', ''),
        COALESCE(NEW.raw_user_meta_data->>'city_in_nepal', 'Kathmandu'),
        COALESCE(NEW.raw_user_meta_data->>'address', 'Kathmandu, Nepal'),
        COALESCE(NEW.raw_user_meta_data->>'qualification', 'NEB +2 Science'),
        COALESCE(NEW.raw_user_meta_data->>'course_interest', 'B.Tech CSE'),
        'student',
        (NEW.email_confirmed_at IS NOT NULL)
    )
    ON CONFLICT (id) DO UPDATE SET
        full_name = COALESCE(EXCLUDED.full_name, public.students_profile.full_name),
        phone = COALESCE(EXCLUDED.phone, public.students_profile.phone),
        is_verified = (NEW.email_confirmed_at IS NOT NULL),
        updated_at = NOW();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT OR UPDATE ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE OR REPLACE FUNCTION public.prevent_profile_privilege_escalation()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    IF auth.role() <> 'service_role' AND NOT public.is_admin_or_service_role() THEN
        NEW.role := OLD.role;
        NEW.is_verified := OLD.is_verified;
    END IF;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_prevent_profile_privilege_escalation ON public.students_profile;
CREATE TRIGGER trg_prevent_profile_privilege_escalation
    BEFORE UPDATE ON public.students_profile
    FOR EACH ROW EXECUTE FUNCTION public.prevent_profile_privilege_escalation();

-- ==============================================================================
-- TABLE 2: online_admission_applications
-- Real-time Online Admission Tracking table with live status updates
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.online_admission_applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    tracking_id TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL,
    email TEXT NOT NULL,
    city_district TEXT DEFAULT 'Kathmandu',
    latest_qualification TEXT,
    overall_gpa_percentage TEXT,
    target_university TEXT NOT NULL,
    preferred_course TEXT NOT NULL,
    marksheet_10th_url TEXT,
    marksheet_12th_url TEXT,
    id_proof_url TEXT,
    additional_notes TEXT,
    status TEXT DEFAULT 'Pending Verification',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.online_admission_applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can insert online admission applications" ON public.online_admission_applications;
CREATE POLICY "online_admissions_insert_public_scoped"
    ON public.online_admission_applications FOR INSERT
    WITH CHECK (user_id IS NULL OR user_id = auth.uid() OR public.is_admin_or_service_role());

DROP POLICY IF EXISTS "Public can read online admission applications" ON public.online_admission_applications;
CREATE POLICY "online_admissions_select_own_or_admin"
    ON public.online_admission_applications FOR SELECT
    USING (public.is_admin_or_service_role() OR (auth.uid() IS NOT NULL AND user_id = auth.uid()));

DROP POLICY IF EXISTS "Staff can update or delete online admission applications" ON public.online_admission_applications;
CREATE POLICY "online_admissions_update_admin_only"
    ON public.online_admission_applications FOR UPDATE
    USING (public.is_admin_or_service_role())
    WITH CHECK (public.is_admin_or_service_role());
CREATE POLICY "online_admissions_delete_admin_only"
    ON public.online_admission_applications FOR DELETE
    USING (public.is_admin_or_service_role());

-- ==============================================================================
-- TABLE 3: admission_inquiries
-- Real-time admissions inquiry submissions from Explore, Scholarships, Compare, UniMatch
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.admission_inquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    percentage_gpa TEXT,
    target_course TEXT,
    target_university TEXT NOT NULL,
    source_feature TEXT NOT NULL,
    message TEXT,
    status TEXT DEFAULT 'Pending',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.admission_inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can insert admission inquiries" ON public.admission_inquiries;
CREATE POLICY "admission_inquiries_insert_public_scoped"
    ON public.admission_inquiries FOR INSERT
    WITH CHECK (user_id IS NULL OR user_id = auth.uid() OR public.is_admin_or_service_role());

DROP POLICY IF EXISTS "Public read or staff manage inquiries" ON public.admission_inquiries;
CREATE POLICY "admission_inquiries_select_own_or_admin"
    ON public.admission_inquiries FOR SELECT
    USING (public.is_admin_or_service_role() OR (auth.uid() IS NOT NULL AND user_id = auth.uid()));

DROP POLICY IF EXISTS "Staff can update or delete inquiries" ON public.admission_inquiries;
CREATE POLICY "admission_inquiries_update_admin_only"
    ON public.admission_inquiries FOR UPDATE
    USING (public.is_admin_or_service_role())
    WITH CHECK (public.is_admin_or_service_role());
CREATE POLICY "admission_inquiries_delete_admin_only"
    ON public.admission_inquiries FOR DELETE
    USING (public.is_admin_or_service_role());

-- ==============================================================================
-- TABLE 4: student_connect_requests
-- Connect With Students (CWS) 1-on-1 senior mentor requests
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.student_connect_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    student_name TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL,
    email TEXT NOT NULL,
    current_education TEXT,
    mentor_name TEXT NOT NULL,
    mentor_university TEXT NOT NULL,
    question_or_message TEXT NOT NULL,
    status TEXT DEFAULT 'Pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.student_connect_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can insert student connect requests" ON public.student_connect_requests;
CREATE POLICY "student_connect_insert_public_scoped"
    ON public.student_connect_requests FOR INSERT
    WITH CHECK (user_id IS NULL OR user_id = auth.uid() OR public.is_admin_or_service_role());

DROP POLICY IF EXISTS "Public can read student connect requests" ON public.student_connect_requests;
CREATE POLICY "student_connect_select_own_or_admin"
    ON public.student_connect_requests FOR SELECT
    USING (public.is_admin_or_service_role() OR (auth.uid() IS NOT NULL AND user_id = auth.uid()));

-- ==============================================================================
-- TABLE 5: mentors & community_questions (Connect With Students CWS Hub)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.mentors (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    from_city_nepal TEXT DEFAULT 'Kathmandu, Nepal',
    current_university TEXT NOT NULL,
    course TEXT NOT NULL,
    year_of_study TEXT DEFAULT '3rd Year',
    verified_badge BOOLEAN DEFAULT TRUE,
    avatar_url TEXT,
    languages JSONB DEFAULT '["Nepali", "English", "Hindi"]'::jsonb,
    about TEXT,
    helpful_answers_count INTEGER DEFAULT 25,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.mentors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access for mentors" ON public.mentors;
CREATE POLICY "Public read access for mentors"
    ON public.mentors FOR SELECT
    USING (true);

CREATE TABLE IF NOT EXISTS public.community_questions (
    id TEXT PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    question TEXT NOT NULL,
    asked_by TEXT NOT NULL,
    asked_date TEXT DEFAULT 'Just now',
    category TEXT DEFAULT 'Admission & Visas',
    answers JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.community_questions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access for community_questions" ON public.community_questions;
CREATE POLICY "Public read access for community_questions"
    ON public.community_questions FOR SELECT
    USING (true);

CREATE POLICY "community_questions_insert_authenticated"
    ON public.community_questions FOR INSERT
    WITH CHECK (auth.uid() IS NOT NULL AND (user_id IS NULL OR user_id = auth.uid()));

DROP POLICY IF EXISTS "Public insert/update for community_questions" ON public.community_questions;
CREATE POLICY "community_questions_update_own_or_admin"
    ON public.community_questions FOR UPDATE
    USING (public.is_admin_or_service_role() OR (auth.uid() IS NOT NULL AND user_id = auth.uid()))
    WITH CHECK (public.is_admin_or_service_role() OR (auth.uid() IS NOT NULL AND user_id = auth.uid()));
CREATE POLICY "community_questions_delete_admin_only"
    ON public.community_questions FOR DELETE
    USING (public.is_admin_or_service_role());

-- ==============================================================================
-- TABLE 6: unimatch_submissions, scholarship_leads & feature_logs
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.unimatch_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    student_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    nationality TEXT DEFAULT 'Nepal',
    board TEXT,
    percentage_gpa TEXT,
    stream TEXT,
    budget TEXT,
    hostel_preference TEXT,
    career_aspirations TEXT,
    matched_universities JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.unimatch_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can insert unimatch submissions" ON public.unimatch_submissions;
CREATE POLICY "unimatch_insert_public_scoped"
    ON public.unimatch_submissions FOR INSERT
    WITH CHECK (user_id IS NULL OR user_id = auth.uid() OR public.is_admin_or_service_role());

DROP POLICY IF EXISTS "Public and staff can view unimatch submissions" ON public.unimatch_submissions;
CREATE POLICY "unimatch_select_own_or_admin"
    ON public.unimatch_submissions FOR SELECT
    USING (public.is_admin_or_service_role() OR (auth.uid() IS NOT NULL AND user_id = auth.uid()));

CREATE TABLE IF NOT EXISTS public.scholarship_leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    full_name TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL,
    email TEXT NOT NULL,
    neb_gpa TEXT,
    scholarship_name TEXT NOT NULL,
    target_course TEXT,
    status TEXT DEFAULT 'Pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.scholarship_leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can insert scholarship leads" ON public.scholarship_leads;
CREATE POLICY "scholarship_leads_insert_public_scoped"
    ON public.scholarship_leads FOR INSERT
    WITH CHECK (user_id IS NULL OR user_id = auth.uid() OR public.is_admin_or_service_role());

DROP POLICY IF EXISTS "Public can view scholarship leads" ON public.scholarship_leads;
CREATE POLICY "scholarship_leads_select_own_or_admin"
    ON public.scholarship_leads FOR SELECT
    USING (public.is_admin_or_service_role() OR (auth.uid() IS NOT NULL AND user_id = auth.uid()));

CREATE TABLE IF NOT EXISTS public.feature_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    feature_name TEXT NOT NULL,
    action_details TEXT,
    compared_universities JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.feature_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can insert feature logs" ON public.feature_logs;
CREATE POLICY "feature_logs_insert_public_scoped"
    ON public.feature_logs FOR INSERT
    WITH CHECK (user_id IS NULL OR user_id = auth.uid() OR public.is_admin_or_service_role());

DROP POLICY IF EXISTS "Public and staff can view feature logs" ON public.feature_logs;
CREATE POLICY "feature_logs_select_admin_only"
    ON public.feature_logs FOR SELECT
    USING (public.is_admin_or_service_role());

-- ==============================================================================
-- TABLE 7: universities & scholarships
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.universities (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    location TEXT NOT NULL,
    state TEXT,
    country TEXT DEFAULT 'India',
    ranking TEXT,
    tuition_fee TEXT,
    scholarship_info TEXT,
    website TEXT,
    logo_url TEXT,
    courses JSONB DEFAULT '[]'::jsonb,
    highlights JSONB DEFAULT '[]'::jsonb,
    fee_structure JSONB DEFAULT '{}'::jsonb,
    rankings JSONB DEFAULT '{}'::jsonb,
    accredition TEXT DEFAULT 'NAAC A+',
    tu_equivalence_recognized BOOLEAN DEFAULT TRUE,
    nepal_student_association BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.universities ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access for universities" ON public.universities;
CREATE POLICY "Public read access for universities" 
    ON public.universities FOR SELECT 
    USING (true);

CREATE TABLE IF NOT EXISTS public.scholarships (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    type_compex_iccr_saarc TEXT NOT NULL DEFAULT 'INSTITUTIONAL',
    provider TEXT NOT NULL,
    deadline DATE,
    eligibility_criteria JSONB DEFAULT '[]'::jsonb,
    grant_amount TEXT NOT NULL,
    official_portal_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.scholarships ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access for scholarships" ON public.scholarships;
CREATE POLICY "Public read access for scholarships" 
    ON public.scholarships FOR SELECT 
    USING (true);

-- ==============================================================================
-- ENABLE SUPABASE REALTIME FOR ONLINE ADMISSION TRACKING & CWS
-- ==============================================================================
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_publication_tables 
        WHERE pubname = 'supabase_realtime' AND tablename = 'online_admission_applications'
    ) THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.online_admission_applications;
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_publication_tables 
        WHERE pubname = 'supabase_realtime' AND tablename = 'student_connect_requests'
    ) THEN
        ALTER PUBLICATION supabase_realtime ADD TABLE public.student_connect_requests;
    END IF;
EXCEPTION WHEN OTHERS THEN
    NULL;
END $$;

-- ==============================================================================
-- PERFORMANCE INDEXES FOR FAST PAGINATION, FILTERING & LOOKUPS
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_universities_name ON public.universities (name);
CREATE INDEX IF NOT EXISTS idx_universities_country_state ON public.universities (country, state);
CREATE INDEX IF NOT EXISTS idx_universities_ranking ON public.universities (ranking);
CREATE INDEX IF NOT EXISTS idx_universities_courses_gin ON public.universities USING GIN (courses);
CREATE INDEX IF NOT EXISTS idx_scholarships_active_deadline ON public.scholarships (is_active, deadline);
CREATE INDEX IF NOT EXISTS idx_online_admissions_tracking_id ON public.online_admission_applications (tracking_id);
CREATE INDEX IF NOT EXISTS idx_online_admissions_created_at ON public.online_admission_applications (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_admission_inquiries_created_at ON public.admission_inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_student_connect_created_at ON public.student_connect_requests (created_at DESC);

