import NavigationBar from "@/components/layout/navigation-bar";
import FooterBar from "@/components/layout/footer-bar";
import ContentDisplay from "@/components/layout/content-display";
import TopBar from "@/components/layout/top-bar";
import { Header3 } from "@/components/common/text-styles";
import HorizontalLine from "@/components/common/horizontal-line";

import document from '@/assets/documents/Curriculum.pdf'
import PdfViewer from "@/features/pdf-viewer";
import DownloadButton from "./components/DownloadButton";

function Resume() {
    return (
        <main id="resume">
            <TopBar>
                <NavigationBar/>
            </TopBar>
            <ContentDisplay>
                <Header3>Resume</Header3>
                <HorizontalLine/>
                <div style={{display: "flex", justifyContent:'center'}}>
                    <DownloadButton/>
                </div>
                {/* Once backend is working, change to call document */}
                <PdfViewer file={document}/>
            </ContentDisplay>
            <FooterBar/>
        </main>
    )
}

export default Resume;