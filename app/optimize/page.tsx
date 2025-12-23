import Image from "next/image";

const IMG = "/stadium-large.jpg";
const WIDTH = 1200;
const HEIGHT = 800;

export default function OptimizePage() {
  return (
    <main>
      <h1>Tối ưu ảnh & font</h1>
      <p className="muted">So sánh &lt;img&gt; truyền thống với next/image.</p>

      <div className="section">
        <h3>Thẻ img (có thể gây CLS)</h3>
        <img className="demo" src={IMG} alt="stadium" />
      </div>

      <div className="section">
        <h3>next/image (tối ưu)</h3>
        <Image
          src={IMG}
          alt="stadium"
          width={WIDTH}
          height={HEIGHT}
          placeholder="empty"
          sizes="(max-width: 768px) 100vw, 1200px"
          style={{ width: "100%", height: "auto", borderRadius: 10, border: "1px solid #e2e8f0" }}
        />
        <p className="muted" style={{ marginTop: "0.5rem" }}>
          next/image đặt sẵn width/height ({WIDTH}x{HEIGHT}) để loại bỏ layout shift.
        </p>
      </div>

      <p className="muted" style={{ marginTop: "1rem" }}>
        Font Inter được self-hosted qua next/font/google (khai báo trong layout).
      </p>
    </main>
  );
}
