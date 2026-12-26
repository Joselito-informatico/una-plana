import { useEffect } from 'react';
import { PrintSheet } from './sheet/PrintSheet';
import { Toaster } from './ui/Toaster';
import { useRoute } from './useRoute';
import { Welcome } from './Welcome';
import { Wizard } from './Wizard';

export default function App() {
  const route = useRoute();
  useEffect(() => {
    if (route === 'inicio') document.title = 'Una Plana: haz tu currículum gratis';
  }, [route]);
  return (
    <>
      {route === 'inicio' ? <Welcome /> : <Wizard step={route} />}
      <Toaster />
      <PrintSheet onWelcome={route === 'inicio'} />
    </>
  );
}
