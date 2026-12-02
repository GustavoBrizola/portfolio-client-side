import NavigationBar from "@/components/layout/navigation-bar";
import FooterBar from "@/components/layout/footer-bar";
import ContentDisplay from "@/components/layout/content-display";
import TopBar from "@/components/layout/top-bar";

import { Header3 } from "@/components/common/text-styles";
// import PersonalProjects from "./components/PersonalProjects";

function Projects() {
    return (
        <main id="projects">
            <TopBar>
                <NavigationBar/>
            </TopBar>
            <ContentDisplay>
                <Header3>Nothing here yet.</Header3>
                {/* <PersonalProjects/> */}
            </ContentDisplay>
            <FooterBar/>
        </main>
    )
}

export default Projects;