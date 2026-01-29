import Banner from "./components/Banner";
import Carousel from "./components/Carousel";
import ContactTeam from "./components/ContactTeam";
import ForEnterprise from "./components/ForEnterprise";
import ForHome from "./components/ForHome";
import NewsGrid from "./components/NewsGrid";

export default function Home() {
  return (
    <>
      <Carousel />
      <ForHome />
      <ForEnterprise />
      <Banner />
      <NewsGrid />
      <ContactTeam />
    </>
  );
}
