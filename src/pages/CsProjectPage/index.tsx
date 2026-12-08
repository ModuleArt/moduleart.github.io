import { FC } from 'react'
import { Link } from '@/components/Link'
import './index.scss'
import { PageMeta } from '@/components/PageMeta'
import { Props } from './Props'

export const CsProjectPage: FC<Props> = ({ project }) => {
  const authorName = 'Eugene Volynko'
  const authorUrl = 'https://www.linkedin.com/in/eugene-volynko-a98564193'
  const appIcon = '/assets/images/projects/plain-budget/icon.webp'
  const iosUrl = 'https://apps.apple.com/app/id6742550265'
  // const androidUrl = ''
  const macosUrl = 'itms-apps:://apps.apple.com/app/id6742550265'
  // const windowsUrl = ''

  const scrollToBottom = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    })
  }

  const scrollToDesktop = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth',
    })
  }

  return (
    <div className="cs-project-page">
      <PageMeta title={`${project.title} - ${project.shortDescription}`} />

      <div className="cs-project-page__head">
        <div className="cs-project-page__section-cols">
          <div className="cs-project-page__section-col">
            <div className="cs-project-page__phone-holder">
              <img className="cs-project-page__phone" src="/assets/images/iphone.png" alt="" />
              <div className="cs-project-page__screenshot">
                <img src="/assets/images/projects/plain-budget/mobile-home.webp" alt="Home" />
              </div>
            </div>
          </div>
          <div className="cs-project-page__section-col">
            <img width={96} height={96} className="cs-project-page__app-icon" src={appIcon} alt={`${project.title} icon`} />
            <h1 className="cs-project-page__title">{project.title}</h1>
            <h2 className="cs-project-page__description">
              {project.shortDescription}
              <br />
              Developed by <Link className="cs-project-page__author" href={authorUrl} text={authorName} />
            </h2>
            <div className="cs-project-page__buttons">
              <div className="cs-project-page__button-holder">
                <a className="cs-project-page__button" href={iosUrl} target="_blank">
                  <img width={32} height={32} src="/assets/images/icons/google-material-icons/ic:baseline-apple.svg" alt="Download" />
                  <div className="cs-project-page__button-text">
                    <div className="cs-project-page__button-text-prefix">Get iOS app on</div>
                    <div className="cs-project-page__button-text-postfix">App Store</div>
                  </div>
                </a>
              </div>
              {/* <div className="cs-project-page__button-holder">
                <a className="cs-project-page__button" href={androidUrl}>
                  <img width={32} height={32} src="/assets/images/icons/google-material-icons/ic:baseline-android.svg" alt="Download" />
                  <div className="cs-project-page__button-text">
                    <div className="cs-project-page__button-text-prefix">Get Android app on</div>
                    <div className="cs-project-page__button-text-postfix">Google Play</div>
                  </div>
                </a>
              </div> */}
            </div>
            <div>
              <Link className="cs-project-page__scroll-to-desktop-button" onClick={scrollToDesktop} text="Looking for a PC version?" />
            </div>
          </div>
        </div>
      </div>

      <div className="cs-project-page__scroll-down-container">
        <button className="cs-project-page__scroll-down-button" onClick={scrollToBottom}>
          <img width={32} height={32} src="/assets/images/icons/google-material-icons/ic:baseline-chevron-right.svg" alt="Download" />
        </button>
      </div>

      <div className="cs-project-page__section">
        <div className="cs-project-page__section-cols cs-project-page__section-cols--reversed">
          <div className="cs-project-page__section-col">
            <h2 className="cs-project-page__title">Accounts</h2>
            <h3 className="cs-project-page__subtitle">See your total balance</h3>
            <div className="cs-project-page__description">
              <ul>
                <li>
                  <span>💳</span> Credit cards
                </li>
                <li>
                  <span>💵</span> Cash
                </li>
                <li>
                  <span>₿</span> Crypto
                </li>
                <li>
                  <span>📊</span> Stocks
                </li>
                <li>
                  <span>🐷</span> Savings
                </li>
              </ul>
            </div>
          </div>
          <div className="cs-project-page__section-col">
            <div className="cs-project-page__phone-holder">
              <img className="cs-project-page__phone" src="/assets/images/iphone.png" alt="" />
              <div className="cs-project-page__screenshot">
                <img src="/assets/images/projects/plain-budget/mobile-accounts.webp" alt="Accounts" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="cs-project-page__section">
        <div className="cs-project-page__section-cols">
          <div className="cs-project-page__section-col">
            <div className="cs-project-page__phone-holder">
              <img className="cs-project-page__phone" src="/assets/images/iphone.png" alt="" />
              <div className="cs-project-page__screenshot">
                <img src="/assets/images/projects/plain-budget/mobile-add-expense.webp" alt="Add expense" />
              </div>
            </div>
          </div>
          <div className="cs-project-page__section-col">
            <h2 className="cs-project-page__title">Transactions</h2>
            <h3 className="cs-project-page__subtitle">The best way to track</h3>
            <div className="cs-project-page__description">
              <ul>
                <li>💼 Income</li>
                <li>🛒 Expenses</li>
                <li>🔁 Transfers</li>
                <li>📈 Profits</li>
                <li>📉 Losses</li>
                <li>🤝 Debts</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="cs-project-page__section">
        <div className="cs-project-page__section-cols cs-project-page__section-cols--tile">
          <div className="cs-project-page__section-col">
            <h2 className="cs-project-page__title">Debts</h2>
            <h3 className="cs-project-page__subtitle">Keep track of who owes you - and what you owe</h3>
            <div className="cs-project-page__phone-holder">
              <img className="cs-project-page__phone" src="/assets/images/iphone.png" alt="" />
              <div className="cs-project-page__screenshot">
                <img src="/assets/images/projects/plain-budget/mobile-debts.webp" alt="Debts" />
              </div>
            </div>
          </div>
          <div className="cs-project-page__section-col">
            <h2 className="cs-project-page__title">Security</h2>
            <h3 className="cs-project-page__subtitle">
              Your financial data stays yours - protected with industry-standard encryption, local-first storage, and zero third-party ad tracking
            </h3>
            <div className="cs-project-page__phone-holder">
              <img className="cs-project-page__phone" src="/assets/images/iphone.png" alt="" />
              <div className="cs-project-page__screenshot">
                <img src="/assets/images/projects/plain-budget/mobile-security.webp" alt="Security" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="cs-project-page__section">
        <div className="cs-project-page__section-cols cs-project-page__section-cols--tile">
          <div className="cs-project-page__section-col">
            <h2 className="cs-project-page__title">Reminders</h2>
            <h3 className="cs-project-page__subtitle">Get gentle reminders to help you stay consistent with expense tracking</h3>
            <div className="cs-project-page__phone-holder">
              <img className="cs-project-page__phone" src="/assets/images/iphone.png" alt="" />
              <div className="cs-project-page__screenshot">
                <img src="/assets/images/projects/plain-budget/mobile-reminders.webp" alt="Reminders" />
              </div>
            </div>
          </div>
          <div className="cs-project-page__section-col">
            <h2 className="cs-project-page__title">Light Theme</h2>
            <h3 className="cs-project-page__subtitle">Choose your destiny</h3>
            <div className="cs-project-page__phone-holder">
              <img className="cs-project-page__phone" src="/assets/images/iphone.png" alt="" />
              <div className="cs-project-page__screenshot">
                <img src="/assets/images/projects/plain-budget/mobile-light.webp" alt="Light Theme" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="cs-project-page__section">
        <div className="cs-project-page__section-cols cs-project-page__section-cols--tile">
          <div className="cs-project-page__section-col">
            <h2 className="cs-project-page__title">PlainBudget Desktop</h2>
            <h3 className="cs-project-page__subtitle">Available everywhere</h3>
            <img className="cs-project-page__screenshot-desktop" src="/assets/images/projects/plain-budget/desktop-home.webp" alt="PlainBudget Desktop" />
          </div>
        </div>

        <div className="cs-project-page__buttons cs-project-page__buttons--centered">
          <div className="cs-project-page__button-holder">
            <a className="cs-project-page__button" href={macosUrl}>
              <img width={32} height={32} src="/assets/images/icons/google-material-icons/ic:baseline-apple.svg" alt="Download" />
              <div className="cs-project-page__button-text">
                <div className="cs-project-page__button-text-prefix">Get macOS app on</div>
                <div className="cs-project-page__button-text-postfix">App Store</div>
              </div>
            </a>
          </div>
          {/* <div className="cs-project-page__button-holder">
            <a className="cs-project-page__button" href={windowsUrl}>
              <img width={32} height={32} src="/assets/images/icons/google-material-icons/ic:baseline-window.svg" alt="Download" />
              <div className="cs-project-page__button-text">
                <div className="cs-project-page__button-text-prefix">Download for</div>
                <div className="cs-project-page__button-text-postfix">Windows</div>
              </div>
            </a>
          </div> */}
        </div>
      </div>
    </div>
  )
}
