import { NextResponse, type NextRequest } from 'next/server';

const MOCK_PROFILES: Record<string, { provider: string; username: string; name: string; avatar: string }> = {
  Google: {
    provider: 'Google',
    username: 'lucas.berry',
    name: 'Lucas Berry',
    avatar: 'https://ui-avatars.com/api/?name=Google+User&background=6B46C1&color=fff',
  },
  Discord: {
    provider: 'Discord',
    username: 'lucas#2048',
    name: 'Lucas Berry',
    avatar: 'https://ui-avatars.com/api/?name=Discord+User&background=5865F2&color=fff',
  },
  Twitch: {
    provider: 'Twitch',
    username: 'lucas_gg',
    name: 'Lucas Berry',
    avatar: 'https://ui-avatars.com/api/?name=Twitch+User&background=9146FF&color=fff',
  },
  YouTube: {
    provider: 'YouTube',
    username: 'lucas.channel',
    name: 'Lucas Berry',
    avatar: 'https://ui-avatars.com/api/?name=YouTube+User&background=FF0000&color=fff',
  },
};

export async function GET(_req: NextRequest, { params }: { params: Promise<{ provider: string }> }) {
  const { provider } = await params;
  const providerKey = provider?.charAt(0).toUpperCase() + provider?.slice(1).toLowerCase();
  const profile = MOCK_PROFILES[providerKey];

  if (!profile) {
    return NextResponse.json({ error: 'Provider not supported' }, { status: 400 });
  }

  return NextResponse.json({
    connected: true,
    provider: providerKey,
    profile,
    mock: true,
  });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ provider: string }> }) {
  const { provider } = await params;
  const providerKey = provider?.charAt(0).toUpperCase() + provider?.slice(1).toLowerCase();
  const profile = MOCK_PROFILES[providerKey];

  if (!profile) {
    return NextResponse.json({ error: 'Provider not supported' }, { status: 400 });
  }

  return NextResponse.json({
    connected: false,
    provider: providerKey,
    message: 'Disconnected successfully',
    mock: true,
  });
}