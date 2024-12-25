import { BadgeSize } from '../pages/badge-configuration/badge-preview';
import BadgePreview from './BadgePreview';

type Props = {
  printRef: any;
  allUsers: any[];
  bgImage?: string | null;
  paperSize?: BadgeSize;
  subRefs?: any; // only for scrolling purposes
};

const BadgeMultiple = ({
  printRef,
  allUsers,
  bgImage,
  paperSize,
  subRefs
}: Props) => {
  return (
    <div ref={printRef} className="badge-multiple-wrapper">
      {allUsers.map((eachUser, index) => (
        <div
          key={index}
          className="mb-2"
          // For scrolling purposes only
          ref={subRefs ? (el) => (subRefs.current[index] = el) : null} // Assign ref to each badge div
          data-user-id={eachUser.userId} // Store the user ID as a data attribute
        >
          <BadgePreview
            key={index}
            printRef={null}
            paperSize={paperSize || 'A4'}
            bgImage={bgImage || ''}
            user={eachUser}
          />
        </div>
      ))}
    </div>
  );
};

export default BadgeMultiple;
