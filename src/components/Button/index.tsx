import { FC } from 'react'
import { Props } from './Props'
import cn from 'classnames'
import './index.scss'

export const Button: FC<Props> = ({
  className = '',
  imgSrc,
  href,
  isPrimary = false,
  text,
  textAbove,
  textAfter,
  description,
  isDisabled = false,
  isNewTab = false,
}) => {
  const isShrinked = !!textAbove

  return (
    <div
      className={cn({
        button: true,
        'button--primary': isPrimary,
        'button--disabled': isDisabled,
        'button--shrinked': isShrinked,
        [className]: true,
      })}
    >
      <a className="button__action" href={href} target={isNewTab ? '_blank' : undefined}>
        <img width={isShrinked ? 32 : 24} height={isShrinked ? 32 : 24} src={imgSrc} alt={text} />
        <div className="button__action-text">
          {textAbove && <span className="button__action-text-above">{textAbove}</span>}
          <span className="button__action-text-main">{text}</span>
        </div>
        {textAfter && <span className="button__action-text-after">{textAfter}</span>}
      </a>
      {description && <span className="button__description">{description}</span>}
    </div>
  )
}
