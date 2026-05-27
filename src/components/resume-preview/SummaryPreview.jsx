import React from 'react'

const SummaryPreview = ({resumeInfo}) => {
  return (
    <p className="text-xs capitalize-first-word ">{resumeInfo?.summary}</p>
  );
}

export default SummaryPreview
