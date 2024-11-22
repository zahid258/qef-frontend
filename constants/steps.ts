export const duplicateSteps = [
  {
    step: 'Select a tournament'
  },
  {
    step: 'General Information, Access Zones & Default Rider Settings'
  },
  {
    step: 'Role Categories & Sub Role Categories'
  }
];
export const RoleSteps = [
  {
    step: 'General Information'
  },
  {
    step: 'Sub-Role Categories'
  },
  {
    step: 'Generated Form Structure'
  }
];

{
  /* {steps.map((step, index) => (
          <div key={index} className="flex items-center">
            <div
              className={cn(
                'flex size-8 min-w-8 items-center justify-center rounded-full',
                currentStep === index
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-black'
              )}
            >
              {index + 1}
            </div>
            <span className="ml-2 text-xs text-black">{step}</span>
            {index < steps.length - 1 && (
              <div className="mx-4 w-16 border-t-4 border-white" />
            )}
          </div>
        ))} */
}
