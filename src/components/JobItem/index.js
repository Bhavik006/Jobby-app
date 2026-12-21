import {BsFillBriefcaseFill, BsFillStarFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import {Link} from 'react-router-dom'
import './index.css'

const JobItem = props => {
  const {details} = props
  const {
    id,
    employmentType,
    companyLogoUrl,
    jobDescription,
    location,
    packagePerAnum,
    title,
    rating,
  } = details
  return (
    <li className="job-card">
      <Link to={`/jobs/${id}`}>
        <div className="job-card-content">
          <div className="job-header">
            <div className="job-title-section">
              <img
                src={companyLogoUrl}
                alt="company logo"
                className="company-logo"
              />
              <div className="job-title-details">
                <h1 className="job-title">{title}</h1>
                <div className="job-rating">
                  <BsFillStarFill className="star-icon" />

                  <p> {rating}</p>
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
              <h1 className="job-package">{packagePerAnum}</h1>
            </div>
          </div>
          <hr className="job-divider" />
          <div className="job-description-section">
            <h1 className="description-heading">Description</h1>
            <p className="job-description">{jobDescription}</p>
          </div>
        </div>
      </Link>
    </li>
  )
}

export default JobItem
