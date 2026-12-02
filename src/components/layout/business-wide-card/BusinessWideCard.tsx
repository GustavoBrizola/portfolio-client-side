import { Children } from 'react';
import styles from './BusinessWideCard.module.css'

const BusinessWideCard = ({children, ...props}: any) => {
    return (
        <article className={styles.businessWideCard} {...props}>
            {Children.map(children, child => <>{child}</>)}
        </article>
    )
}

export default BusinessWideCard;