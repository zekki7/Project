import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Email dan password diperlukan' }, { status: 400 })
    }

    // TODO: Integrate dengan Supabase Auth
    // const { data, error } = await supabase.auth.signInWithPassword({
    //   email,
    //   password,
    // })

    // Simulasi untuk development
    console.log('[Auth] Login request:', { email })

    // Create response dengan cookie untuk session
    const response = NextResponse.json(
      {
        success: true,
        message: 'Login berhasil',
      },
      { status: 200 }
    )

    // TODO: Set secure cookie dengan session token
    // response.cookies.set('session', token, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === 'production',
    //   sameSite: 'lax',
    //   maxAge: 60 * 60 * 24 * 7, // 7 days
    // })

    return response
  } catch (error) {
    console.error('[Auth] Login error:', error)
    return NextResponse.json({ error: 'Terjadi kesalahan server' }, { status: 500 })
  }
}
