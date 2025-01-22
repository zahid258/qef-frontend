import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { CustomUser } from '@/auth.config';
import { useAddCommentForUser } from '@/react-query/hooks/users/useAddCommentForUser';
import { useDeleteCommentForUser } from '@/react-query/hooks/users/useDeleteCommentForUser';
import { useEditCommentForUser } from '@/react-query/hooks/users/useEditCommentForUser';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Textarea } from '../ui/textarea';

type CommentsModalProps = {
  isOpen: boolean;
  onClose: () => void;
  mode: 'add' | 'edit' | 'delete' | 'view';
  userId: number | undefined;
  subRoleCategoryId: number | undefined;
  initialComment: string;
};

const CommentsModal = ({
  isOpen,
  onClose,
  mode,
  userId,
  subRoleCategoryId,
  initialComment
}: CommentsModalProps) => {
  const [comment, setComment] = useState(initialComment);
  const [currentMode, setCurrentMode] = useState(mode);
  const [savedComment, setSavedComment] = useState(initialComment);

  const { data: session } = useSession();
  const user = session?.user as CustomUser;
  const token = user?.token;

  const { mutateAsync: addComment, isPending: isAddingComment } =
    useAddCommentForUser({ token });
  const { mutateAsync: editComment, isPending: isEditingComment } =
    useEditCommentForUser({ token });
  const { mutateAsync: deleteComment, isPending: isDeletingComment } =
    useDeleteCommentForUser({ token });

  useEffect(() => {
    setCurrentMode(mode);
    setComment(savedComment);
  }, [mode]);

  useEffect(() => {
    setSavedComment(initialComment);
    setComment(initialComment);
  }, [initialComment]);

  const handleSave = async () => {
    try {
      await addComment({ userId, subRoleCategoryId, comment });
      setSavedComment(comment);
      toast.success('Comment added for user successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setCurrentMode('view');
      onClose();
    }
  };

  const handleEditComment = async () => {
    try {
      await editComment({ userId, subRoleCategoryId, comment });
      setSavedComment(comment);
      toast.success('Comment edited for user successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setCurrentMode('view');
      onClose();
    }
  };

  const handleDelete = async () => {
    try {
      await deleteComment({ userId, subRoleCategoryId });
      setSavedComment('');
      setComment('');
      toast.success('Comment deleted for user successfully.');
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setCurrentMode('add');
      onClose();
    }
  };

  const renderContent = () => {
    switch (currentMode) {
      case 'add':
        return (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-medium text-black">
                Add Comments
              </DialogTitle>
            </DialogHeader>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Enter your comments here..."
              className="min-h-[150px] resize-none"
            />
            <div className="mt-6 flex flex-col space-y-4">
              <Button
                onClick={handleSave}
                className="w-full bg-maroon"
                disabled={isAddingComment}
              >
                Save
              </Button>
              <Button variant="faded" onClick={onClose} className="w-full">
                Close
              </Button>
            </div>
          </>
        );

      case 'edit':
        return (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-medium text-black">
                Edit Comments
              </DialogTitle>
            </DialogHeader>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Enter your comments here..."
              className="min-h-[50px] resize-none"
            />
            <div className="mt-6 flex flex-col space-y-4">
              <Button
                onClick={handleEditComment}
                className="w-full bg-maroon"
                disabled={isEditingComment}
              >
                Edit Comment
              </Button>
              <Button
                onClick={() => setCurrentMode('delete')}
                className="w-full bg-gray-200 text-gray-700 hover:bg-gray-300"
              >
                Delete Comment
              </Button>
              <Button
                variant="faded"
                onClick={() => {
                  setComment(savedComment);
                  setCurrentMode('view');
                  onClose();
                }}
                className="w-full"
              >
                Close
              </Button>
            </div>
          </>
        );

      case 'delete':
        return (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-medium text-black">
                Delete Comment
              </DialogTitle>
            </DialogHeader>
            <div className="text-sm text-gray-700">
              You are about to delete an Additional Comment for this User. Are
              you sure you want to do this?
            </div>
            <div className="mt-6 flex flex-col space-y-4">
              <Button
                onClick={handleDelete}
                className="w-full bg-maroon"
                disabled={isDeletingComment}
              >
                Delete
              </Button>
              <Button variant="faded" onClick={onClose} className="w-full">
                Close
              </Button>
            </div>
          </>
        );

      case 'view':
        return (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-medium text-black">
                Additional Comments
              </DialogTitle>
            </DialogHeader>
            <div className="mt-4 text-sm text-gray-800">
              {savedComment || 'No comments available.'}
            </div>
            <div className="mt-6 flex flex-col space-y-4">
              <Button
                onClick={() => setCurrentMode('edit')}
                className="w-full bg-maroon"
              >
                Edit Comment
              </Button>
              <Button
                onClick={() => setCurrentMode('delete')}
                className="w-full bg-gray-200 text-gray-700 hover:bg-gray-300"
              >
                Delete Comment
              </Button>
              <Button variant="faded" onClick={onClose} className="w-full">
                Close
              </Button>
            </div>
          </>
        );
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={() => {
        setComment(savedComment);
        setCurrentMode('view');
        onClose();
      }}
    >
      <DialogContent className="bg-white text-black">
        {renderContent()}
      </DialogContent>
    </Dialog>
  );
};

export default CommentsModal;
