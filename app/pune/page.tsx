import LocationLanding from '../components/LocationLanding';
import GoogleAnalytics from '../components/GoogleAnalytics';

export default function PunePage() {
  return (
    <>
      <GoogleAnalytics trackingId="G-K0CBD8V11D" />
      <LocationLanding location="pune" locationName="Pune" />
    </>
  );
}

