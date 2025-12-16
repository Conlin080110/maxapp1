import { useNavigate } from "react-router-dom";
import CardButton from "../components/CardButton.jsx";

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="wrap">
      <header className="homeHeader">
        <div className="homeTitle">편의 어플</div>
        <div className="homeSub">필요한 기능만 빠르게</div>

        <div className="pillRow">
          <span className="pill">심플</span>
          <span className="pill">빠름</span>
          <span className="pill">로그인 없음</span>
        </div>
      </header>

      <main className="content">
        <div className="grid">
          <CardButton icon="🍕" title="배달비 나누기" desc="더치페이 자동 계산" onClick={() => nav("/delivery")} />
          <CardButton icon="💳" title="정산" desc="누가 누구에게 얼마" onClick={() => nav("/settle")} />
          <CardButton icon="🍜" title="뭐먹지" desc="조건으로 걸러서 결정" onClick={() => nav("/pick")} />
          <CardButton icon="✨" title="업데이트 예정" desc="최저가 · 택배 · 복용" badge="Soon" onClick={() => {}} />
        </div>

        <div className="hint">
          팁: 결과 카드 오른쪽 <b>복사</b> 버튼을 눌러서 바로 공유할 수 있어요.
        </div>
      </main>
    </div>
  );
}
