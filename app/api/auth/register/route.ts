import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Email dan password diperlukan' }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password minimal 6 karakter' }, { status: 400 })
    }

    // TODO: Integrate dengan Supabase Auth
    // const { data, error } = await supabase.auth.signUp({
    //   email,
    //   password,
    // })

    // Simulasi untuk development
    console.log('[Auth] Register request:', { email })

    return NextResponse.json(
      {
        success: true,
        message: 'Registrasi berhasil. Silakan login.',
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('[Auth] Register error:', error)
    return NextResponse.json({ error: 'Terjadi kesalahan server' }, { status: 500 })
  }
}
