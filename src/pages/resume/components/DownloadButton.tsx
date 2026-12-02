import Button from "@/components/common/button"
import downloadico from '@/assets/icons/ui/download_white.svg';
import document from '@/assets/documents/Curriculum.pdf'

const DownloadButton = () => {
    return (
        <Button isDisabled={false} size="large" onClick={() => window.open(document)}>
            <img src={downloadico} alt="d"/>
            <span>Download</span>
        </Button>
    )
}

export default DownloadButton;