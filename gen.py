import qrcode
# Simple QR code
img = qrcode.make("https://ghassan.app/cisco")
img.save("basic_qr.png")