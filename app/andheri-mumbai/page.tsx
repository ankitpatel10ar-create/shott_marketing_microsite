import LocationLanding from '../components/LocationLanding';
import GoogleAnalytics from '../components/GoogleAnalytics';
import FacebookPixel from '../components/FacebookPixel';

export default function AndheriMumbaiPage() {
  return (
    <>
      <GoogleAnalytics trackingId="G-HZW2ZH6ZG5" />
      <FacebookPixel pixelId="8607873522664455" />
      <LocationLanding location="andheri-mumbai" locationName="Mumbai - Andheri" />
    </>
  );
}

