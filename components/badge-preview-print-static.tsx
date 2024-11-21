import React from 'react';
import { X } from 'lucide-react';
import { toastNotification } from '@/constants/StaticText/supervisor';
import toast from 'react-hot-toast';
import { Button } from './ui/button';

const badgePreviewPrintStatic = ({
  setViewTable,
  multiplePrintBadgeModal,
  setMultiplePrintBadgeModal,
  selectedSize,
  setMultiplePrint
}: any) => {
  const {
    id,
    email,
    designation,
    affiliation,
    last_name,
    lastName,
    nationality,
    name
  } = multiplePrintBadgeModal;

  const buttonActions = [
    {
      text: 'cancel',
      onClick: () => setMultiplePrintBadgeModal(undefined)
    },
    {
      text: 'Add more',
      onClick: () => console.log('Action 2 clicked')
    },
    {
      text: 'Print Badges',
      onClick: () => {
        setMultiplePrint(false);
        setViewTable(true);
        setMultiplePrintBadgeModal(undefined);
        toast.success(toastNotification.information);

        setTimeout(() => {
          toast.success(toastNotification.printed);
        }, 1500);
      }
    }
  ];
  const btn = [
    {
      text: 'Ser', // Button text
      color: 'bg-blue-200 text-white',
      onClick: () => console.log('Ser button clicked') // onClick handler
    },
    {
      text: 'It',
      color: 'bg-[#3EAA9C] text-white',
      onClick: () => console.log('It button clicked')
    },
    {
      text: 'Cr',
      color: 'bg-green-300 text-black',
      onClick: () => console.log('Cr button clicked')
    }
  ];
  return (
    <div className="relative min-h-screen w-full max-w-[35%]   rounded-md bg-transparent">
      <div className="] flex flex-col justify-between  text-white ">
        <div className="flex flex-col gap-y-7">
          <div className="flex items-center justify-between">
            <p className="mb-2 text-base font-normal  text-black">
              Badge Preview
            </p>
            <button
              onClick={() => setMultiplePrintBadgeModal(undefined)}
              className="focus:outline-none"
            >
              <X className="text-gray-500" />
            </button>
          </div>
          <div
            className={`flex h-full min-h-screen w-full flex-col items-center justify-center gap-8  rounded-xl bg-[#374151]`}
          >
            <div
              className={`relative flex     w-full ${
                selectedSize == 'A4'
                  ? 'scale-100'
                  : selectedSize == 'A5'
                  ? 'scale-95'
                  : selectedSize == 'A6'
                  ? 'scale-75'
                  : selectedSize == 'A7'
                  ? 'scale-50'
                  : null
              }  mx-auto flex-col items-center justify-center rounded-md rounded-t-none bg-black text-white`}
              style={{
                marginTop: '3%'
              }}
            >
              <div
                className={`flex h-[500px] flex-col  items-start justify-center`}
                style={{
                  backgroundColor: '#374151',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  width: '100%',
                  height: '100%'
                }}
              >
                {/* Overlay Access Zones and Badge Information */}
                <div className="   w-full  flex-row">
                  <div className="flex items-start justify-between  space-x-2 px-4 text-black">
                    <div className="grid w-full   grid-cols-2 gap-2">
                      {btn.map((item: any, index: number) => (
                        <button
                          key={index}
                          className={`${item.color} rounded-md px-8  py-2 uppercase`}
                        >
                          {item.text}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-col items-center text-black">
                      <div
                        className="relative mx-auto  mb-1 flex items-center justify-center  rounded-md  bg-gray-500 text-black"
                        style={{
                          height: '220px',
                          width: '200px'
                        }}
                      >
                        <span>Uploaded Image</span>
                      </div>
                      <span className="flex">
                        <p
                          className="text-xs text-gray-500 "
                          style={{ fontSize: '0.75rem' }}
                        >
                          ID: 000000000
                        </p>
                        <p
                          className="ml-1 text-xs text-gray-500"
                          style={{ fontSize: '0.75rem' }}
                        >
                          Badge #000
                        </p>
                      </span>
                    </div>
                  </div>
                  <div
                    className={`mx-auto mt-4  flex w-full max-w-[80%] flex-col items-start space-y-1 px-4 text-black`}
                  >
                    {[
                      name,
                      'Novalabs',
                      'senior it technician',
                      'it support',
                      'nova labs'
                    ].map((field, index) => (
                      <div
                        key={index}
                        className={`text-black' } w-full rounded-md bg-gray-500 bg-transparent text-center
                                                            text-white`}
                        style={{
                          padding: selectedSize === 'A7' ? '4px' : '8px',
                          fontSize: selectedSize === 'A7' ? '0.8rem' : '1rem'
                        }}
                      >
                        <p
                          className={`text-sm font-bold ${
                            index === 0 && ' !text-4xl'
                          } `}
                        >
                          {field}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-[200px] items-center  justify-end gap-3">
        {buttonActions.map((item, index) => {
          const bgColor =
            index === 0
              ? 'bg-black40 hover:bg-gray-200 !text-black'
              : index === 1
              ? 'bg-maroon'
              : index === 2
              ? 'bg-maroon '
              : null;
          return (
            <Button
              key={index}
              className={` rounded-md text-white ${bgColor}`}
              onClick={item.onClick}
            >
              {item.text}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default badgePreviewPrintStatic;
