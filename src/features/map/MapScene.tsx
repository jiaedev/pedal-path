import { Canvas } from '@react-three/fiber';
import { theme } from '../../app/styles/theme';

function MapScene() {
  return (
    <Canvas
      style={{
        backgroundColor: theme.colors.mint,
        width: '100%',
        height: '100%',
      }}
    ></Canvas>
  );
}

export default MapScene;
