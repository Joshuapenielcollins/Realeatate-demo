import HeroFrame, { PageTitle } from "../components/Hero.jsx";
import { Pill } from "../components/Layout.jsx";

export default function NotFound() {
  return (
    <HeroFrame variant="page" bg="/assets/city-aspen.jpg">
      <PageTitle title={<>This page has <em className="s">moved on</em></>} sub="The home or page you were looking for is no longer here.">
        <Pill to="/properties" variant="wt" className="reveal">Browse homes</Pill>
      </PageTitle>
    </HeroFrame>
  );
}
