import Layout from "@/components/layout/Layout"
import HealthConditionCategory from "@/components/sections/HealthConditionCategory"
import DealProduct1 from "@/components/sections/DealProduct1"
import Product1 from "@/components/sections/Product1"
import Shop from "@/components/sections/Shop"
import Slider1 from "@/components/sections/Slider1"
import LongTermCategory from "@/components/sections/LongTermCategory";

export const metadata = {
    title: 'TakeCare - Healthcare at DoorStep',
    description: 'Healthcare at doorstep',
}
export default function Home() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={1}>
                <Slider1/>
                <HealthConditionCategory/>
                <LongTermCategory/>
                <Product1/>
                {/*<DealProduct1/>*/}
                {/*<Shop/>*/}
            </Layout>
        </>
    )
}