import { ImageResponse } from 'next/og';

export const size = {
    width: 180,
    height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: '#020617',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '8px solid #10b981',
                }}
            >
                <div style={{ fontSize: 68, fontWeight: 900, color: '#10b981' }}>CA</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#38bdf8' }}>CYBERAPP</div>
            </div>
        ),
        { ...size }
    );
}