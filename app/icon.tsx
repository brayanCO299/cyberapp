import { ImageResponse } from 'next/og';

export const size = {
    width: 512,
    height: 512,
};
export const contentType = 'image/png';

export default function Icon() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: 'linear-gradient(135deg, #020617 0%, #0f172a 100%)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '96px',
                    border: '16px solid #10b981',
                }}
            >
                <div
                    style={{
                        fontSize: 180,
                        fontWeight: 900,
                        color: '#10b981',
                        letterSpacing: '-6px',
                    }}
                >
                    CA
                </div>
                <div
                    style={{
                        fontSize: 36,
                        fontWeight: 700,
                        color: '#38bdf8',
                        marginTop: 8,
                        letterSpacing: '4px',
                    }}
                >
                    CYBERAPP
                </div>
            </div>
        ),
        { ...size }
    );
}