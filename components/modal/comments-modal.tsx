import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '../ui/dialog';
import { Textarea } from '../ui/textarea';

type CommentsModalProps = {
  isOpen: boolean;
  onClose: () => void;
  mode: 'add' | 'edit' | 'delete' | 'view';
  initialComment?: string;
  onSave?: (comment: string) => void;
  onDelete?: () => void;
};

const CommentsModal = ({
  isOpen,
  onClose,
  mode,
  initialComment = '',
  onSave,
  onDelete
}: CommentsModalProps) => {
  const [comment, setComment] = useState(initialComment);
  const [currentMode, setCurrentMode] = useState(mode);

  useEffect(() => {
    setCurrentMode(mode);
  }, [mode]);

  const handleSave = () => {
    onSave?.(comment);
    onClose();
  };

  const handleDelete = () => {
    onDelete?.();
    onClose();
  };

  const renderContent = () => {
    switch (currentMode) {
      case 'add':
        return (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-medium text-black">
                Additional Comments
              </DialogTitle>
            </DialogHeader>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Enter your comments here..."
              className="min-h-[150px] resize-none"
            />
            <div className="mt-6 flex flex-col space-y-4">
              <Button onClick={handleSave} className="w-full bg-maroon">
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
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <p className="text-sm text-gray-700">{comment}</p>
            </div>
            <div className="mt-6 flex flex-col space-y-4">
              <Button onClick={() => setCurrentMode('add')} className="w-full bg-maroon">
                Edit Comment
              </Button>
              <Button onClick={() => setCurrentMode('delete')} className="w-full bg-gray-200 text-gray-700 hover:bg-gray-300">
                Delete Comment
              </Button>
              <Button variant="faded" onClick={onClose} className="w-full">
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
              You are about to delete an Additional Comment for this User. Are you sure you want to do this?
            </div>
            <div className="mt-6 flex flex-col space-y-4">
              <Button onClick={handleDelete} className="w-full bg-maroon">
                Delete
              </Button>
              <Button variant="faded" onClick={() => setCurrentMode('edit')} className="w-full">
                Close
              </Button>
            </div>
          </>
        );

      case 'view':
      default:
        return (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-medium text-black">
                Additional Comments
              </DialogTitle>
            </DialogHeader>
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <p className="text-sm text-gray-700">{comment}</p>
            </div>
            <div className="mt-6 flex flex-col space-y-4">
              <Button onClick={() => setCurrentMode('add')} className="w-full bg-maroon">
                Edit Comment
              </Button>
              <Button onClick={() => setCurrentMode('delete')} className="w-full bg-gray-200 text-gray-700 hover:bg-gray-300">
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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white text-black">
        {renderContent()}
      </DialogContent>
    </Dialog>
  );
};

export default CommentsModal;
