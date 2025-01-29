import { formatDateTime } from '@/utils/formateDate';

const ActivityLog = ({ logData }: { logData: any }) => {
  return (
    <div className="h-screen w-full rounded-2xl bg-white p-6 shadow-md">
      {/* Activity Log Details */}
      <div className="mb-6">
        <h2 className="mb-2 text-sm  text-gray-300">Activity Log Details</h2>
        <div className="grid grid-cols-3 gap-4 text-sm text-black">
          <div className="flex flex-col gap-y-2 ">
            <div>Full Name:</div>
            <div>Role:</div>
            <div>Logged Activity:</div>
            <div>Timestamp:</div>
          </div>
          <div className="col-span-2 flex  flex-col  gap-y-2 text-black">
            <div>{logData.userName}</div>
            <div>{logData.userDetails.roles}</div>
            <div>{logData.actionMessage}</div>
            <div>{formatDateTime(logData.timestamp)}</div>
          </div>
        </div>
      </div>
      {/* Bulk Printed User */}
      {(logData.actionMessage === 'Bulk Printed User Badges' ||
        logData.actionMessage === 'Printed User Badge') && (
        <div className="overflow-hidden rounded-lg border-l-2 border-r-2 border-t-2">
          <table className="w-full   text-left text-sm">
            <thead className=" rounded-lg">
              <tr>
                <th className="border-b-2 px-3 py-2 text-gray-300">
                  User Full Name
                </th>
                <th className="border-b-2 px-3 py-2 text-gray-300">
                  Registered ID
                </th>
              </tr>
            </thead>
            <tbody className="rounded-lg">
              {logData.newRecordData.map((user: any, index: any) => (
                <tr key={index} className="text-black">
                  <td className="border-b-2 px-3 py-2">
                    {`${user?.userDetails?.first_name} ${user?.userDetails?.last_name}`}
                  </td>
                  <td className="border-b-2 px-3 py-2">
                    {user?.userDetails?.reg_number}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Bulk Printed User */}
      {logData.actionMessage === 'Imported Users' && (
        <div className="overflow-hidden rounded-lg border-l-2 border-r-2 border-t-2">
          <table className="w-full   text-left text-sm">
            <thead className=" rounded-lg">
              <tr>
                <th className="border-b-2 px-3 py-2 text-gray-300">
                  User Full Name
                </th>
                <th className="border-b-2 px-3 py-2 text-gray-300">
                  Registered ID
                </th>
              </tr>
            </thead>
            <tbody className="rounded-lg">
              {logData.newRecordData.map((user: any, index: any) => (
                <tr key={index} className="text-black">
                  <td className="border-b-2 px-3 py-2">
                    {`${user?.first_name} ${user?.last_name}`}
                  </td>
                  <td className="border-b-2 px-3 py-2">{user?.reg_number}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {/* Access zone details TODO */}
      {(logData.actionMessage === 'Disabled Access Zone' ||
        logData.actionMessage === 'Enabled Access Zone') && (
        <div className="mb-6 rounded-lg bg-white p-4 shadow">
          <h2 className="mb-2 text-sm uppercase text-gray-400">
            Access Zone Details
          </h2>
          <div className="grid grid-cols-2 gap-4 text-sm text-black">
            <div className="flex flex-col gap-y-2">
              <div>Abbreviation</div>
              <div>Access Zone</div>
              <div>Zone Color</div>
              <div>Protected Zone</div>
            </div>
            <div className="flex flex-col gap-y-2">
              <div>{logData?.oldRecordData?.abbreviation}</div>
              <div>{logData?.oldRecordData?.name}</div>
              <div className="flex items-center gap-x-2">
                <div className="flex items-center justify-start gap-x-2">
                  <span
                    className="h-4 w-4 rounded border border-gray-300 "
                    style={{
                      backgroundColor: logData?.oldRecordData?.access_zone_color
                    }}
                  />
                  <span>{logData?.oldRecordData?.access_zone_color}</span>
                </div>
              </div>
              <div>{logData?.newRecordData?.is_protected ? '✔️' : '❌'}</div>
            </div>
          </div>
        </div>
      )}

      {/* Detail Old New  TODO */}
      {(logData.actionMessage === 'Deleted Access Zone' ||
        logData.actionMessage === 'Edited Access Zone' ||
        logData.actionMessage === 'Created Access Zone') && (
        <div className="mb-6 rounded-lg bg-white p-4 shadow">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm uppercase text-gray-400">Details</h2>
            <h2 className="text-sm uppercase text-gray-400">Old</h2>
            <h2 className="text-sm uppercase text-gray-400">New</h2>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm text-black">
            <div className="flex flex-col gap-y-2">
              <div>Abbreviation</div>
              <div>Access Zone</div>
              <div>Zone Color</div>
              <div>Protected Zone</div>
            </div>
            <div className="flex flex-col gap-y-2 text-gray-500">
              <div>{logData?.oldRecordData?.abbreviation || '-'}</div>
              <div>{logData?.oldRecordData?.name || '-'}</div>
              <div className="flex items-center gap-x-2">
                {logData?.oldRecordData?.access_zone_color ? (
                  <>
                    <span
                      className="h-4 w-4 rounded-full border border-gray-300"
                      style={{
                        backgroundColor:
                          logData?.oldRecordData?.access_zone_color
                      }}
                    />
                    <span>{logData.oldRecordData.access_zone_color}</span>
                  </>
                ) : (
                  <span>🚫 None</span>
                )}
              </div>
              <div>{logData?.oldRecordData?.is_protected ? '✔️' : '❌'}</div>
            </div>
            <div className="flex flex-col gap-y-2">
              <div>{logData?.newRecordData?.abbreviation || '-'}</div>
              <div>{logData?.newRecordData?.name || '-'}</div>
              <div className="flex items-center gap-x-2">
                <span
                  className="h-4 w-4 rounded-full border border-gray-300"
                  style={{
                    backgroundColor: logData?.newRecordData?.access_zone_color
                  }}
                />
                <span>{logData?.newRecordData?.access_zone_color || '-'}</span>
              </div>
              <div>{logData?.newRecordData?.is_protected ? '✔️' : '❌'}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityLog;
