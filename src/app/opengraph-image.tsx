import { ImageResponse } from "next/og";

export const alt =
  "KopiyanteaPOS | Android coffee shop point of sale built to work offline";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#000000",
          padding: 48,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#181818",
            border: "2px solid #313131",
            borderRadius: 24,
            padding: 56,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  backgroundColor: "#0F766E",
                  border: "2px solid #5EEAD4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  fontSize: 28,
                  fontWeight: 600,
                }}
              >
                K
              </div>
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 600,
                  color: "#FFFFFF",
                }}
              >
                KopiyanteaPOS
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: "#272727",
                border: "1px solid #313131",
                color: "#5EEAD4",
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              Android POS
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              maxWidth: 880,
            }}
          >
            <div
              style={{
                fontSize: 56,
                fontWeight: 600,
                lineHeight: 1.12,
                color: "#FFFFFF",
              }}
            >
              Kasir kedai kopi yang tetap jalan saat internet terputus
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 400,
                lineHeight: 1.4,
                color: "#C4C4C4",
              }}
            >
              Simpan transaksi lokal, potong stok resep otomatis, dan cetak
              struk thermal Bluetooth 58mm atau 80mm.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid #313131",
              paddingTop: 24,
              fontSize: 22,
              color: "#9B9B9B",
            }}
          >
            <span>kopiyantea-pos.alamaby.com</span>
            <span style={{ color: "#38BDF8", fontWeight: 600 }}>
              Mulai gratis · Uji coba Plus 30 hari
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
