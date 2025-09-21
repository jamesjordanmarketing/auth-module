# Database Setup Instructions

## Prerequisites

1. The categ-module database must already be set up
2. You must have access to the Supabase dashboard for project: https://hqhtbxlgzysfbekexwku.supabase.co

## Setup Process

### Step 1: Verify Existing Schema
1. Go to Supabase Dashboard → SQL Editor
2. Run this query to verify existing tables:
```sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('user_profiles', 'documents', 'workflow_sessions', 'categories');
```

### Step 2: Run Auth Extensions
1. Copy the contents of `database/schema-extensions.sql`
2. Paste into Supabase SQL Editor
3. Click "Run" to execute
4. Verify success message appears

### Step 3: Test Integration
1. Verify trigger works by checking auth.users table exists
2. Test that user_profiles has new auth columns
3. Confirm organizations tables are created

## Troubleshooting

- If user_profiles doesn't exist, run categ-module setup-database.sql first
- If triggers fail, check that auth.users table is accessible
- All foreign key relationships should work seamlessly
