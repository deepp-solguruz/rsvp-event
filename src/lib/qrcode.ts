import QRCode from 'qrcode'

/**
 * Generates a Data URL for a QR code.
 */
export async function generateQrDataUrl(text: string): Promise<string> {
  try {
    return await QRCode.toDataURL(text, {
      margin: 2,
      width: 400,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    })
  } catch (err) {
    console.error('QR Generate Error:', err)
    throw err
  }
}
