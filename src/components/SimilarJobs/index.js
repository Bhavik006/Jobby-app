import {BsFillBriefcaseFill, BsFillStarFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import './index.css'

const SimilarJobs = props => {
  const {details} = props
  const {
    company_logo_url,
    employment_type,
    job_description,
    location,
    rating,
    title,
  } = details

  return (
    <li className="similar-job-card">
      <div className="similar-job-content">
        <div className="similar-job-title-section">
          <img
            src={company_logo_url}
            alt="similar job company logo"
            className="similar-company-logo"
          />
          <div className="similar-job-title-details">
            <h1 className="similar-job-title">{title}</h1>
            <div className="similar-job-rating">
              <BsFillStarFill className="similar-star-icon" />
              <p>{rating}</p>
            </div>
          </div>
        </div>

        <div className="similar-job-description-section">
          <h1 className="similar-description-heading">Description</h1>
          <p className="similar-job-description">{job_description}</p>
        </div>

        <div className="similar-job-info">
          <div className="similar-job-info-item">
            <MdLocationOn className="similar-job-info-icon" />
            <p>{location}</p>
          </div>
          <div className="similar-job-info-item">
            <BsFillBriefcaseFill className="similar-job-info-icon" />
            <p>{employment_type}</p>
          </div>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobs
