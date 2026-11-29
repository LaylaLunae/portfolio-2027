import circle from '../../assets/images/selector-circle.svg';
import line from '../../assets/images/selector-line.svg';

const centered = "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2";
// glow effect behind the text
const glow = `${centered} size-[3.5em] rounded-full bg-radial from-white/25 to-transparent to-70%`;
const circleMask = "[mask-image:linear-gradient(to_bottom,black_28%,transparent_36%,transparent_68%,black_72%)]";
// circle from the selector
const circleLayer = `${centered} size-[2.4em] max-w-none ${circleMask}`;
// line below the text
const lineLayer = "absolute left-1/2 top-[calc(50%+0.25em)] w-[3.85em] max-w-none -translate-x-1/2";

function NavSelector() {
    return (
        <span aria-hidden="true" className="pointer-events-none">
            <span className={glow} />
            <img className={circleLayer} src={circle} alt="" />
            <img className={lineLayer} src={line} alt="" />
        </span>
    );
}

export default NavSelector
