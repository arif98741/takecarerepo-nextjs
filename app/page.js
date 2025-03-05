import Layout from "@/components/layout/Layout"
import HealthConditionCategory from "@/components/sections/HealthConditionCategory"
import DealProduct1 from "@/components/sections/DealProduct1"
import Product1 from "@/components/sections/Product1"
import Shop from "@/components/sections/Shop"
import Slider1 from "@/components/sections/Slider1"
import LongTermCategory from "@/components/sections/LongTermCategory";
import Testimonial1 from "@/components/sections/Testimonial1";

// app/layout.js (or wherever your layout file is located)
export const metadata = {
    title: 'Take Care - Healthcare at Door Step',
    description: 'Healthcare at Door Step',
    icons: {
        icon: '/assets/img/logo/favicon.png',  // Path to your favicon
    },
};
export default function Home() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={1}>
<<<<<<< HEAD
                <div className="">
                    <Slider1/>
                    <HealthConditionCategory/>
                    <LongTermCategory/>
                    <Product1/>
                    <Testimonial1 />

                    {/*<DealProduct1/>*/}
                    {/*<Shop/>*/}
                </div>
=======
                <Slider1/>
                <HealthConditionCategory/>
                <LongTermCategory/>
                <Product1/>
                <Testimonial1 />

                {/*<DealProduct1/>*/}
                {/*<Shop/>*/}
>>>>>>> c8ae9bfeca0c4c17acd859b529b5f54f62cb050d
            </Layout>
        </>
    )
}