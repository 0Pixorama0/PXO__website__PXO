import Image from "next/image";
import s from "./home.module.css";

/* FloatMate product mock: a video interview with the FloatMate copilot
   floating over its right side, catching the question and drafting an
   answer. Illustration with sample data, decorative throughout. Every
   animation starts hidden and ends visible, so with motion off the finished
   frame shows. */

const Sparkle = ({ size = 14, fill = "#fff" }: { size?: number; fill?: string }) => (
  <svg viewBox="0 0 24 24" width={size} height={size}>
    <path d="M12 2.5l2.3 7.2 7.2 2.3-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3z" fill={fill} />
  </svg>
);

const Check = ({ color }: { color: string }) => (
  <svg viewBox="0 0 16 16" width="12" height="12" className={s.fmMark}>
    <circle cx="8" cy="8" r="8" fill={color} />
    <path d="M4.6 8.2l2.2 2.2 4.6-4.8" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function FloatMateMock() {
  return (
    <div className={s.fmStage} aria-hidden="true">
      {/* Call window */}
      <div className={s.fmCall}>
        <div className={s.fmBar}>
          <span className={s.fmDots}>
            <i style={{ background: "#FF5F57" }} />
            <i style={{ background: "#FEBC2E" }} />
            <i style={{ background: "#28C840" }} />
          </span>
          <span className={s.fmTitle}>Interview · Senior Engineer · 24:18</span>
          <span className={s.fmRec}>
            <i />
            24:18
          </span>
        </div>
        <div className={s.fmVideo}>
          <div className={s.fmPhoto}>
            <Image
              src="/img/home/floatmate-call.jpg"
              alt=""
              width={279}
              height={293}
              sizes="(max-width: 820px) 60vw, 320px"
            />
            {/* Self view, laid over the one baked into the photo. */}
            <div className={s.fmSelf}>
              <Image
                src="/img/home/floatmate-you.jpg"
                alt=""
                width={360}
                height={262}
                sizes="120px"
                className={s.fmSelfImg}
              />
              <span className={s.fmYou}>You</span>
              <span className={s.fmMic}>
                <svg viewBox="0 0 24 24" width="8" height="8">
                  <rect x="9" y="3.5" width="6" height="11" rx="3" fill="#fff" />
                  <path d="M6 11a6 6 0 0 0 12 0M12 17v3.5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </div>
          </div>
        </div>
        <div className={s.fmCtrls}>
          <svg viewBox="0 0 24 24" width="14" height="14" className={s.fmPlain}>
            <rect x="9" y="3.5" width="6" height="11" rx="3" fill="currentColor" />
            <path d="M6 11a6 6 0 0 0 12 0M12 17v3.5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </svg>
          <svg viewBox="0 0 24 24" width="15" height="15" className={s.fmPlain}>
            <rect x="3" y="6.5" width="12.5" height="11" rx="2.5" fill="currentColor" />
            <path d="M16.5 10.5l4.5-2.6v8.2l-4.5-2.6z" fill="currentColor" />
          </svg>
          <span className={s.fmGap} />
          <span className={s.fmBtn}>
            <svg viewBox="0 0 24 24" width="13" height="13">
              <rect x="9" y="3.5" width="6" height="11" rx="3" fill="currentColor" />
              <path d="M6 11a6 6 0 0 0 12 0M12 17v3.5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </svg>
          </span>
          <span className={s.fmBtn}>
            <svg viewBox="0 0 24 24" width="13" height="13">
              <rect x="3" y="4.5" width="18" height="12.5" rx="2.5" stroke="currentColor" strokeWidth="1.8" fill="none" />
              <path d="M12 14V8.5M9.5 11l2.5-2.5 2.5 2.5M8 20h8" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className={`${s.fmBtn} ${s.fmEnd}`}>
            <svg viewBox="0 0 24 24" width="14" height="14">
              <path d="M3.5 13.5c4.8-4.4 12.2-4.4 17 0l-2.2 2.4-3.2-1.6v-2.2a10 10 0 0 0-6.2 0v2.2l-3.2 1.6z" fill="#fff" />
            </svg>
          </span>
        </div>
      </div>

      {/* FloatMate copilot overlay */}
      <div className={`${s.fmPanel} ${s.float}`}>
        <div className={s.fmHead}>
          <span className={s.fmLogo}>
            <Sparkle size={13} />
          </span>
          <b>FloatMate</b>
          <span className={s.fmRight}>
            <span className={s.fmListen}>
              <span className={s.fmEq}>
                <i />
                <i />
                <i />
                <i />
              </span>
              Listening...
            </span>
            <span className={s.fmTag}>Live AI Copilot</span>
          </span>
        </div>

        <div className={s.fmQ}>
          <small>Question detected</small>
          <p>&ldquo;Tell me about a time you handled a production outage.&rdquo;</p>
          <span className={s.fmQSpark}>
            <Sparkle size={13} fill="#9db8ff" />
          </span>
        </div>

        <div className={s.fmA}>
          <small>
            Suggested answer
            <span className={s.fmAuto}>Auto answer · High match</span>
          </small>
          <ul>
            <li style={{ animationDelay: "0.4s" }}>
              <i className={s.fmBullet} />
              <span>
                <b>Situation:</b> Checkout API down at peak, causing ~12% of orders to fail.
              </span>
            </li>
            <li style={{ animationDelay: "1.1s" }}>
              <Check color="#2E8BFF" />
              <span>
                <b>Action:</b> Rolled back the release within 6 minutes, traced a database connection pool
                leak.
                <span className={s.fmCaret} />
              </span>
            </li>
            <li style={{ animationDelay: "1.8s" }}>
              <Check color="#19C37D" />
              <span>
                <b>Result:</b> Implemented a canary stage &amp; automated alerts; issue has not recurred.
              </span>
            </li>
          </ul>
        </div>

        <div className={s.fmActions}>
          <span className={s.fmPrimary}>Answer</span>
          <span className={s.fmGhost}>Clear</span>
          <span className={s.fmKey}>Ctrl ↵</span>
        </div>
        <p className={s.fmFoot}>Copilot is ready · Press Ctrl+Space to edit</p>
        <span className={s.fmStar}>
          <Sparkle size={34} fill="rgba(255,255,255,.55)" />
        </span>
      </div>
    </div>
  );
}

