// app/api/delete-account/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error("Missing required environment variables: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
}

// Use service role key for admin operations
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false,
    },
});

export async function POST(request: NextRequest) {
    try {
        const { email } = await request.json();

        if (!email) {
            return NextResponse.json(
                { error: "Email is required" },
                { status: 400 }
            );
        }

        // Step 1: Find the user by email in auth table
        const { data: authData, error: authError } = await supabase.auth.admin.listUsers();

        if (authError) {
            console.error("Error fetching users:", authError);
            return NextResponse.json(
                { error: "Failed to fetch user data" },
                { status: 500 }
            );
        }

        const user = authData.users.find(u => u.email === email);

        if (!user) {
            return NextResponse.json(
                { error: "No account found with this email address" },
                { status: 404 }
            );
        }

        const userId = user.id;

        // Step 2: Delete related records from employees table
        const { error: employeeError } = await supabase
            .from("employees")
            .delete()
            .eq("id", userId);

        if (employeeError) {
            console.error("Error deleting employee records:", employeeError);
            return NextResponse.json(
                { error: "Failed to delete employee records" },
                { status: 500 }
            );
        }

        // Step 3: Delete any other related data (add more tables as needed)
        // Example: attendance records, etc.
        const { error: attendanceError } = await supabase
            .from("attendance")
            .delete()
            .eq("employee_id", userId);

        const { error: timeEntryError } = await supabase
            .from("time_entries")
            .delete()
            .eq("employee_id", userId);

        // Step 4: Delete the user from auth
        const { error: deleteAuthError } = await supabase.auth.admin.deleteUser(userId);

        if (deleteAuthError) {
            console.error("Error deleting auth user:", deleteAuthError);
            return NextResponse.json(
                { error: "Failed to delete user account" },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { message: "Account successfully deleted" },
            { status: 200 }
        );

    } catch (error) {
        console.error("Unexpected error:", error);
        return NextResponse.json(
            { error: "An unexpected error occurred" },
            { status: 500 }
        );
    }
}