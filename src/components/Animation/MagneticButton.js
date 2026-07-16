import { useMagneticButton } from '../../hooks/useMagneticButton';

const MagneticButton = ({ children, className = '', as: Tag = 'button', ...props }) => {
  const ref = useMagneticButton();

  return (
    <Tag ref={ref} className={`magnetic-btn ${className}`} data-cursor="interactive" {...props}>
      {children}
    </Tag>
  );
};

export default MagneticButton;
