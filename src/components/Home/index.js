import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Home = props => {
  const findJobs = () => {
    const {history} = props
    history.replace('/jobs')
  }
  return (
    <>
      <Header />
      <div className="home-container">
        <div className="home-content">
          <h1 className="home-heading">
            Find The Job That <br /> Fits Your Life
          </h1>
          <p className="home-description">
            Millions of people are searching for jobs,salary information,company
            reviews.Find the job that fits your abilities and potential
          </p>
          <div className="find-jobs-container">
            <Link to="/jobs">
              <button
                type="button"
                className="find-jobs-button"
                onClick={findJobs}
              >
                Find Jobs
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
