import NavigationBar from "@/components/layout/navigation-bar";
import FooterBar from "@/components/layout/footer-bar";
import ContentDisplay from "@/components/layout/content-display";
import TopBar from "@/components/layout/top-bar";

function ProjectDetails() {

    return(
        <main>
            <TopBar>
                <NavigationBar/>
            </TopBar>
            <ContentDisplay>
                {/* Build here */}
            </ContentDisplay>
            <FooterBar/>
        </main>
    )
}

export default ProjectDetails;