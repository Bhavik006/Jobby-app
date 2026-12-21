import {Component} from 'react'
import {BsFillBriefcaseFill, BsFillStarFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import Header from '../Header'
import SimilarJobs from '../SimilarJobs'
import './index.css'

class JobDetail extends Component {
  state = {isLoading: true, isFailure: false, jobDetails: {}, similarJobs: []}

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({isLoading: true})
    const {match} = this.props
    const {id} = match.params
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, options)
    console.log(response)
    if (response.ok) {
      const data = await response.json()
      const jobDetailsObject = data.job_details
      console.log(data)
      const formattedData = {
        companyLogoUrl: jobDetailsObject.company_logo_url,
        companyWebsiteUrl: jobDetailsObject.company_website_url,
        employmentType: jobDetailsObject.employment_type,
        id: jobDetailsObject.id,
        jobDescription: jobDetailsObject.job_description,
        lifeAtCompany: {
          description: jobDetailsObject.life_at_company.description,
          imageUrl: jobDetailsObject.life_at_company.image_url,
        },
        location: jobDetailsObject.location,
        packagePerAnnum: jobDetailsObject.package_per_annum,
        rating: jobDetailsObject.rating,
        skills: jobDetailsObject.skills.map(eachSkill => ({
          imageUrl: eachSkill.image_url,
          name: eachSkill.name,
        })),
        title: jobDetailsObject.title,
      }
      this.setState({
        isLoading: false,
        isFailure: false,
        jobDetails: formattedData,
        similarJobs: data.similar_jobs,
      })
    } else {
      this.setState({isLoading: false, isFailure: true})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailure = () => (
    <div className="no-jobs-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="no-jobs-image"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button
        type="button"
        onClick={this.getJobDetails}
        className="retry-button"
      >
        Retry
      </button>
    </div>
  )

  renderSuccess = () => {
    const {isLoading, isFailure, jobDetails, similarJobs} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      id,
      jobDescription,
      lifeAtCompany,
      location,
      packagePerAnnum,
      rating,
      skills,
      title,
    } = jobDetails

    return (
      <div className="job-detail-page">
        <div className="job-detail-card">
          <div className="job-card-content">
            <div className="job-header">
              <div className="job-title-section">
                <img
                  src={companyLogoUrl}
                  alt="job details company logo"
                  className="company-logo"
                />
                <div className="job-title-details">
                  <h1 className="job-title">{title}</h1>
                  <div className="job-rating">
                    <BsFillStarFill className="star-icon" />
                    <p>{rating}</p>
                  </div>
                </div>
              </div>
              <div className="job-info-section">
                <div className="job-info">
                  <div className="job-info-item">
                    <MdLocationOn className="job-info-icon" />
                    <p>{location}</p>
                  </div>
                  <div className="job-info-item">
                    <BsFillBriefcaseFill className="job-info-icon" />
                    <p>{employmentType}</p>
                  </div>
                </div>
                <p className="job-package">{packagePerAnnum}</p>
              </div>
            </div>

            <hr className="job-divider" />

            <div className="job-description-section">
              <div className="detail-description-header">
                <h1 className="description-heading">Description</h1>
                <a
                  href={companyWebsiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="company-website-link"
                >
                  Visit <span>↗</span>
                </a>
              </div>
              <p className="job-description">{jobDescription}</p>
            </div>

            <div className="skills-section">
              <h1 className="detail-section-heading">Skills</h1>
              <ul className="skills-list">
                {skills.map(item => (
                  <li key={item.name} className="skill-item">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="skill-image"
                    />
                    <p className="skill-name">{item.name}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="life-company-section">
              <h1 className="detail-section-heading">Life at Company</h1>
              <div className="life-company-content">
                <p className="life-company-description">
                  {lifeAtCompany.description}
                </p>
                <img
                  src={lifeAtCompany.imageUrl}
                  alt="life at company"
                  className="life-company-image"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="similar-jobs-section">
          <h1 className="similar-jobs-heading">Similar Jobs</h1>
          <ul className="similar-jobs-list">
            {similarJobs.map(item => (
              <SimilarJobs key={item.id} details={item} />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  render() {
    const {isLoading, isFailure, jobDetails, similarJobs} = this.state

    return (
      <>
        <Header />
        <div className="job-detail-container">
          {isLoading
            ? this.renderLoader()
            : isFailure
            ? this.renderFailure()
            : this.renderSuccess()}
        </div>
      </>
    )
  }
}

export default JobDetail
