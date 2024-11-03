'use client';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

// Define possible badge sizes and their dimensions
type BadgeSize = 'A4' | 'A5' | 'A6' | 'A7';

const badgeDimensions: Record<BadgeSize, { width: string; height: string }> = {
  A4: { width: '210mm', height: '297mm' },
  A5: { width: '148mm', height: '210mm' },
  A6: { width: '105mm', height: '148mm' },
  A7: { width: '74mm', height: '105mm' }
};

export default function BadgeConfigurationPreview() {
  const [badgeFiles, setBadgeFiles] = useState<Record<BadgeSize, File | null>>({
    A4: null,
    A5: null,
    A6: null,
    A7: null
  });

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<BadgeSize | null>(null);
  const [isCreated, setIsCreated] = useState(false);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    size: BadgeSize
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setBadgeFiles((prev) => ({ ...prev, [size]: file }));
      setSelectedSize(size);
    }
  };

  const handlePreviewClick = (size: BadgeSize) => {
    if (badgeFiles[size]) {
      const imageUrl = URL.createObjectURL(badgeFiles[size] as File);
      setPreviewImage(imageUrl);
      setSelectedSize(size);
    }
  };

  const handleCreateClick = () => {
    setIsCreated(true);
    toast.success('New badge configuration has been successfully created.');
  };

  return (
    <div className="flex h-full w-full space-x-6 overflow-hidden">
      {/* Left side - Condition to show upload options or badge information */}
      {!isCreated ? (
        <div className="no-scrollbar max-w-1/3 flex flex-col space-y-4 overflow-y-scroll">
          {Object.keys(badgeFiles).map((size) => (
            <div
              key={size}
              className="flex flex-col space-y-2 rounded-md border bg-gray-50 p-4"
            >
              <h3 className="font-medium text-gray-400">{`Upload ${size} Background`}</h3>
              <input
                type="file"
                accept=".jpg, .png"
                onChange={(e) => handleFileChange(e, size as BadgeSize)}
                className="mb-2"
              />
              <div className="h-5 w-full overflow-hidden">
                {badgeFiles[size as BadgeSize] ? (
                  <p className="max-w-full truncate text-sm text-black">
                    {badgeFiles[size as BadgeSize]?.name}
                  </p>
                ) : (
                  <p
                    className="text-sm text-gray-500"
                    style={{ height: '1.25rem' }}
                  >
                    No File Chosen
                  </p>
                )}
              </div>
              <Button className="bg-maroon text-white">Upload</Button>
              <Button
                className="mt-2 bg-gray-200 text-gray-700"
                onClick={() => handlePreviewClick(size as BadgeSize)}
                disabled={!badgeFiles[size as BadgeSize]}
              >
                Preview
              </Button>
            </div>
          ))}
          <div className="mt-6 flex space-x-4">
            <Button className="bg-gray-300 text-black">Discard</Button>
            <Button
              className="bg-maroon text-white"
              onClick={handleCreateClick}
            >
              Create
            </Button>
          </div>
        </div>
      ) : (
        // Saved Configuration Section
        <div className="flex w-1/3 flex-col space-y-4 rounded-md border bg-gray-50 p-4">
          <h3 className="text-lg font-semibold text-black">
            Badge Information
          </h3>
          <div className="flex items-center justify-between">
            <p className="text-gray-600">Badge Status</p>
            <span className="rounded-full bg-green-200 px-3 py-1 text-sm text-green-700">
              Active
            </span>
          </div>
          {Object.keys(badgeFiles).map((size) => (
            <div key={size} className="rounded-md bg-white p-3 shadow-sm">
              <h4 className="font-medium text-gray-500">{`${size} Sized Badge`}</h4>
              <p className="text-sm text-black">
                File Name:{' '}
                {badgeFiles[size as BadgeSize]?.name || 'No File Uploaded'}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Right side - preview display */}
      <div
        className="flex items-center justify-center rounded-md bg-black text-white"
        style={{
          width: selectedSize ? badgeDimensions[selectedSize].width : '100%',
          height: selectedSize ? badgeDimensions[selectedSize].height : '100%',
          backgroundImage: previewImage ? `url(${previewImage})` : 'none',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center'
        }}
      >
        {previewImage ? (
          <img
            src={previewImage}
            alt="Badge Preview"
            style={{
              width: selectedSize
                ? badgeDimensions[selectedSize].width
                : 'auto',
              height: selectedSize
                ? badgeDimensions[selectedSize].height
                : 'auto'
            }}
          />
        ) : (
          <p>
            Please upload a background and click &quot;Preview&quot; to preview
            the design.
          </p>
        )}
      </div>
    </div>
  );
}
