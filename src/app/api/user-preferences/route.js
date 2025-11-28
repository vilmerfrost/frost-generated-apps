import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('user_id');

    if (!userId) {
      return NextResponse.json({ error: 'Missing user_id parameter' }, { status: 400 });
    }

    const { data: userPreferences, error } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) {
      console.error('Error fetching user preferences:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(userPreferences || {}, { status: 200 });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { userId, theme } = await request.json();

    if (!userId || !theme) {
      return NextResponse.json({ error: 'Missing userId or theme in request body' }, { status: 400 });
    }

    const { data: existingPreferences, error: selectError } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', userId);

    if (selectError) {
      console.error('Error checking for existing preferences:', selectError);
      return NextResponse.json({ error: selectError.message }, { status: 500 });
    }

    if (existingPreferences && existingPreferences.length > 0) {
      // Update existing preferences
      const { data, error } = await supabase
        .from('user_preferences')
        .update({ theme: theme, updated_at: new Date()})
        .eq('user_id', userId)
        .select();

      if (error) {
        console.error('Error updating user preferences:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json(data, { status: 200 });
    } else {
      // Create new preferences
      const { data, error } = await supabase
        .from('user_preferences')
        .insert([{ user_id: userId, theme: theme }])
        .select();

      if (error) {
        console.error('Error creating user preferences:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json(data, { status: 201 });
    }
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}