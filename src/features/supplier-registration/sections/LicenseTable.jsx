import { Trash2 } from "lucide-react";

export default function LicenseTable({ licenses, remove, getLabel }) {
  if (!licenses?.length) return null;

  return (
    <div className="border rounded-xl">

      {/* Scroll container */}
      <div className="overflow-x-auto ">

        <table className=" text-sm border-collapse">

          <thead>
            <tr className="bg-[var(--color-gray)] border-b border-gray-300">

              <th className="py-3 px-4 text-left whitespace-nowrap">
                Licence Type
              </th>

              <th className="py-3 px-4 text-left whitespace-nowrap">
                Licence Number
              </th>

              <th className="py-3 px-4 text-left whitespace-nowrap">
                Start Date
              </th>

              <th className="py-3 px-4 text-left whitespace-nowrap">
                Expiry Date
              </th>

              <th className="py-3 px-4 text-right whitespace-nowrap">
                Action
              </th>

            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">

            {licenses.map((license, index) => (
              <tr key={license.id || index}>

                <td className="py-3 px-4 whitespace-nowrap">
                  {getLabel(license.type)}
                </td>

                <td className="py-3 px-4 whitespace-nowrap">
                  {license.number}
                </td>

                <td className="py-3 px-4 whitespace-nowrap">
                  {license.licenseStartDate}
                </td>

                <td className="py-3 px-4 whitespace-nowrap">
                  {license.licenseExpiryDate}
                </td>

                <td className="py-3 px-4 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="text-[var(--color-error)] "
                  >
                    <Trash2 size={18} />
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}