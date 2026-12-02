// Contribution calendar powered by react-github-calendar:
// https://github.com/grubersjoe/react-github-calendar
import { GitHubCalendar } from "react-github-calendar";
import { Suspense } from "react";
import styles from './GithubContributionGraph.module.css'

interface GithubContributionGraphProps {
    githubUser: string;
    graphYear?: number;
    graphMouth?: undefined[];
    showContributionStatus?: boolean;
}

// help: `Date` is an impure function. Calling an impure function can produce unstable results that update unpredictably when the component re-renders
// note: React Compiler skipped optimizing this component or hook. Additional guidance: https://react.dev/reference/eslint-plugin-react-hooks/lints/purity
const GithubContributionGraph: React.FC<GithubContributionGraphProps> = ({ githubUser, graphYear = new Date().getUTCFullYear()}) => {

    return (
        <div className={styles.githubContributionGraph}>
            <Suspense>
                <GitHubCalendar 
                    username={githubUser}
                    blockMargin={1.2}
                    year={graphYear}
                    />
            </Suspense>
        </div>
    )
}

export default GithubContributionGraph;