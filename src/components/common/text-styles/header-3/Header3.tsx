import { Children } from "react"
import styles from './Header3.module.css'

const Header3 = ({children}: any) => {
    return (
        <h3 className={styles.header3}>
            {Children.map(children, child => <>{child}</>)}
        </h3>
    )
}

export default Header3;