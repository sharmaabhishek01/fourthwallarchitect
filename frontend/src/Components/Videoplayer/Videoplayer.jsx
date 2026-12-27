import React, {useRef, useEffect} from 'react'
import '../extras.css'
import Video from '../../assets/aboutvid.mp4'

const Videoplayer = ({playState, setPlayState}) => {

    const player = useRef(null);

    useEffect(() => {
        if (!playState) return;
        const onKey = (e) => e.key === 'Escape' && setPlayState(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [playState, setPlayState]);

    const closePlayer = (e)=>{
        if(e.target ===player.current){
            setPlayState(false);
        }
    }
  return (
    <div className={`video-player  ${playState?'':'hide'}`} ref={player} onClick={closePlayer}>
      {/* Mounted only while open, so it stops playing when closed */}
      {playState && <><button type="button" onClick={(e) => { e.stopPropagation(); setPlayState(false); }} aria-label="Close video">×</button><video src={Video } autoPlay controls></video></>}
    </div>
  )
}

export default Videoplayer
