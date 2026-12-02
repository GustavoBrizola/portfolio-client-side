import { Children } from 'react';
import styles from './BusinessCard.module.css'


const PresentationCard = ({children, ...props}: any) => {
    return (
        <article className={styles.businessCard} {...props}>
            {Children.map(children, child => <>{child}</>)}
        </article>
    )
}

export default PresentationCard;