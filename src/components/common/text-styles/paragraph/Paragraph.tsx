import { Children } from 'react';
import styles from './Paragraph.module.css'

const Paragraph = ({children}: any) => {
    return (
        <p className={styles.paragraph}>
            {Children.map(children, child => <>{child}</>)}
        </p>
    )
}

export default Paragraph;