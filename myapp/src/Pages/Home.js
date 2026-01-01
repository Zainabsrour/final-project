import HeroSection from "../Components/HeroSection";
import CarCategories from "../Components/CarCategories";
import WhyChooseUs from "../Components/WhyChooseUs";
import Comments from "../Components/Comments";
import CommentsData from "../Data/CommentsData";
function Home(){
return (
<div>
    <HeroSection/>
    <CarCategories/>
    <WhyChooseUs/>
    <Comments com={CommentsData}/>
</div>



);
}
export default Home;