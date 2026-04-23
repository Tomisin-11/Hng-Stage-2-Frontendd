import "./Demo.css";

const Demo = ({ onDemo }) => {
  return (
    <div className="demo demo_open">
      <div className="demo__container">
        {/* BillForge SVG logo */}
        <svg viewBox="0 0 103 103" className="demo__logo" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BillForge logo">
          <rect width="103" height="103" rx="20" fill="#7C5DFA"/>
          <path d="M60 20L36 56h22L40 84l32-39H50L60 20z" fill="white"/>
        </svg>

        <p className="demo__text">Welcome to BillForge — explore with sample data</p>

        <div className="demo__buttons-container">
          <button
            type="button"
            className="demo__button demo__button_type_demo"
            onClick={onDemo}
          >
            Explore Demo
          </button>
        </div>
      </div>
    </div>
  );
};
export default Demo;
