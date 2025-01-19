import { Trash } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import CommentsModal from '@/components/modal/comments-modal';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import ThreeDot from '@/components/ui/ThreeDot';
import cardRemove from '@/public/card-remove.svg';
import cardTick from '@/public/card-tick.svg';
import Edit from '@/public/edit.svg';
import enableDisable from '@/public/enable-Disable.svg';
import Disable from '@/public/lock-slash.svg';
import Message from '@/public/message_modal.svg';
import { useUpdateUserProfile } from '@/react-query/hooks/users/useUpdateUserProfile';

type Props = {
  status: string;
  collected: boolean;
  openVerifyIdentityModal: () => void;
  onEditClick: () => void;
  handleDisableUser: () => void;
  handleDisableAdmin: () => void;
  user: any;
  onUpdate: (updatedUser: any) => void;
};

const UsersTableDropdown = ({
  collected,
  status,
  openVerifyIdentityModal,
  onEditClick,
  handleDisableUser,
  handleDisableAdmin,
  user,
  onUpdate
}: Props) => {
  const { data: session } = useSession();
  const currentUser = session?.user as CustomUser;
  const role = currentUser?.role;
  const token = currentUser?.token;

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCommentsModalOpen, setIsCommentsModalOpen] = useState(false);
  const [commentsModalMode, setCommentsModalMode] = useState<
    'add' | 'edit' | 'delete' | 'view'
  >('view');
  const { mutateAsync: updateUserProfile } = useUpdateUserProfile(token);

  const handleCollectionStatusChange = async (newCollectionStatus: boolean) => {
    if (role === 'Super Admin' || role === 'Admin') {
      try {
        await updateUserProfile({
          userId: user.userId,
          token: token,
          email: user.email,
          first_name: user.firstName,
          last_name: user.lastName,
          phone_number: user.phoneNumber,
          designation: user.designation,
          national_id: user.qid,
          passport_number: user.passportNumber,
          arb_first_name: user.arbFirstName,
          arb_last_name: user.arbLastName,
          nationality: user.nationality,
          gender: user.gender,
          affiliation: user.affiliation,
          collected: newCollectionStatus,
          roleCategoryId: user.roleCategoryId,
          subRoleCategoryId: user.subRoleCategoryId,
          perviousSubCategoryId: user.subRoleCategoryId
        });
        toast.success('Collection status updated successfully');
        onUpdate({
          ...user,
          collected: newCollectionStatus
        });
        setIsDropdownOpen(false);
      } catch (error: any) {
        toast.error(error?.message);
      }
    }
  };

  const handleCommentClick = () => {
    setCommentsModalMode(user.comment ? 'view' : 'view');
    setIsCommentsModalOpen(true);
    setIsDropdownOpen(false);
  };

  const handleSaveComment = async (comment: string) => {
    if (role === 'Super Admin' || role === 'Admin') {
      try {
        await updateUserProfile({
          ...user,
          comment,
          token
        });
        toast.success('Comment updated successfully');
        onUpdate({
          ...user,
          comment
        });
      } catch (error: any) {
        toast.error(error?.message);
      }
    }
  };

  const handleDeleteComment = async () => {
    if (role === 'Super Admin' || role === 'Admin') {
      try {
        await updateUserProfile({
          ...user,
          comment: '',
          token
        });
        toast.success('Comment deleted successfully');
        onUpdate({
          ...user,
          comment: ''
        });
      } catch (error: any) {
        toast.error(error?.message);
      }
    }
  };

  return (
    <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
      <DropdownMenuTrigger className="outline-none">
        <ThreeDot />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        {(role === 'Super Admin' || role === 'Admin') &&
          user.printCount > 0 &&
          (!collected ? (
            <DropdownMenuItem
              onClick={() => handleCollectionStatusChange(true)}
            >
              <Image src={cardTick} alt="Preview Badge" className="h-5 w-5" />
              <span>Badge Collected</span>
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem
              onClick={() => handleCollectionStatusChange(false)}
            >
              <Image src={cardRemove} alt="Preview Badge" className="h-5 w-5" />
              <span>Badge Not Collected</span>
            </DropdownMenuItem>
          ))}
        <DropdownMenuItem onClick={onEditClick}>
          <Image src={Edit} alt="Edit" className="h-4 w-4" />
          <span>Edit</span>
        </DropdownMenuItem>

        <DropdownMenuItem onClick={handleCommentClick}>
          <Image src={Message} alt="Message" className="h-4 w-4" />
          <span>{user.comment ? 'Edit Comments' : 'Add Comments'}</span>
        </DropdownMenuItem>

        {status === 'approved' ? (
          <DropdownMenuItem onClick={handleDisableUser}>
            <Image src={Disable} alt="Disable" className="h-4 w-4" />
            <span>Disable</span>
          </DropdownMenuItem>
        ) : (
          <>
            <DropdownMenuItem onClick={handleDisableAdmin}>
              <Image src={enableDisable} alt="" className="h-4 w-4" />
              <span>Enable</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={openVerifyIdentityModal}>
              <Trash className="h-4 w-4" />
              <span>Delete</span>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>

      <CommentsModal
        isOpen={isCommentsModalOpen}
        onClose={() => setIsCommentsModalOpen(false)}
        mode={commentsModalMode}
        initialComment={user.comment}
        onSave={handleSaveComment}
        onDelete={handleDeleteComment}
      />
    </DropdownMenu>
  );
};

export default UsersTableDropdown;
