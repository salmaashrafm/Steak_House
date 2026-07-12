-- SQL Database Setup for Steak House Web Leads
-- Run this script in the SQL Editor of your Supabase Project

CREATE TABLE IF NOT EXISTS public.website_leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    restaurant TEXT NOT NULL, -- Tahlia St, Prince Turki Rd, Riyadh Front
    preferred_date TIMESTAMP WITH TIME ZONE NOT NULL,
    city TEXT NOT NULL,
    message TEXT,
    status TEXT DEFAULT 'New'::text NOT NULL CHECK (status IN ('New', 'Contacted', 'Booked', 'No Show'))
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.website_leads ENABLE ROW LEVEL SECURITY;

-- 1. Policy for Public Insertion (Leads Form submission)
CREATE POLICY "Allow public insert leads" ON public.website_leads
    FOR INSERT 
    WITH CHECK (true);

-- 2. Policy for Authenticated Admin Selection (Leads Dashboard)
CREATE POLICY "Allow authenticated read leads" ON public.website_leads
    FOR SELECT
    TO authenticated
    USING (true);

-- 3. Policy for Authenticated Admin Status Updates
CREATE POLICY "Allow authenticated update leads" ON public.website_leads
    FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Insert premium mock leads (for dashboard presentation and testing)
INSERT INTO public.website_leads (name, phone, email, restaurant, preferred_date, city, message, status) VALUES
('أحمد بن خالد', '+966505123456', 'ahmed.khalid@domain.sa', 'Tahlia St', NOW() + INTERVAL '1 day 3 hours', 'الرياض، السليمانية', 'طاولة لشخصين بمناسبة ذكرى زواجنا، يرجى تزيينها بالورود.', 'New'),
('Sarah Smith', '+966551234567', 'sarah.smith@example.com', 'Riyadh Front', NOW() + INTERVAL '2 days 5 hours', 'Riyadh, Hittin', 'We would like a window seat if possible, thank you.', 'Contacted'),
('فيصل آل سعود', '+966507777777', 'faisal@royal.sa', 'Prince Turki Rd', NOW() + INTERVAL '3 days 1 hour', 'الرياض، النخيل', 'حجز طاولة لـ 8 أشخاص VIP وتجهيز قائمة تذوق اللحوم الخاصة.', 'Booked'),
('محمد الشمري', '+966549876543', 'm.shammari@mail.sa', 'Tahlia St', NOW() - INTERVAL '1 day', 'الرياض، الياسمين', 'تنسيق خدمة كاترينج لعيد ميلاد عائلي لـ 20 شخص.', 'No Show');
