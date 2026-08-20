import {
  OAuth2Client,
  TokenPayload,
} from 'google-auth-library';

const googleClient = new OAuth2Client();

export async function verifyGoogleIdToken(
  idToken: string,
  clientId: string,
): Promise<TokenPayload> {
  const ticket =
    await googleClient.verifyIdToken({
      idToken,
      audience: clientId,
    });

  const payload = ticket.getPayload();

  if (!payload) {
    throw new Error(
      'Invalid Google token.',
    );
  }

  if (!payload.email) {
    throw new Error(
      'Google account has no email.',
    );
  }

  if (payload.email_verified !== true) {
    throw new Error(
      'Google email is not verified.',
    );
  }

  return payload;
}