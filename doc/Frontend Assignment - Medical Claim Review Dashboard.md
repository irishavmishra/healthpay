# **Frontend Assignment \- Medical Claim Review Dashboard**

## **What to Build**

Build a simple dashboard to review medical claims. You'll get a PDF and JSON data \- your job is to show them side-by-side so reviewers can easily compare.

## **Files**

Download from here: [https://drive.google.com/drive/folders/1IXcIoyJ-xEWpr3KGXivlroFmfMPM\_Jo1?usp=drive\_link](https://drive.google.com/drive/folders/1IXcIoyJ-xEWpr3KGXivlroFmfMPM_Jo1?usp=drive_link)

* `final.pdf` \- The claim document  
* `data.json` \- Extracted data

## **Layout**

Split screen: PDF on left, data on right.

## **What to Display**

**Claim Summary**

* Claim ID, type, status  
* Claimed amount vs actual bills total  
* Discrepancy amount and reason

**Patient Info**

* Name, DOB, policy number  
* Contact details

**Bills** For each bill show:

* Invoice number, date, amount, page number  
* Table of items with: name, category, amount, NME flag, deduction reason  
* Highlight items where `is_nme: true` in red

**Audit Issues**

* Medical legibility flags  
* Policy violations  
* Show counts and details

**Document Segments**

* List document types and their page numbers  
* Bonus: make page numbers clickable to jump in PDF

## **Tech Stack**

* React  
* Tailwind CSS  
* Any PDF viewer library (react-pdf recommended)

## **Submission**

Send GitHub repo to: [**advaid@superclaims.ai**](mailto:advaid@superclaims.ai) **with subject : Frontend Developer assignment**

Include:

* Source code  
* README with setup steps  
* A video explaining how the code works

## **Important Notes**

* No backend needed  
* AI-generated code is not preferred \- we want to see YOUR coding style  
* Timeline: 20 February   
* Focus on clean, readable code over fancy features

## **What We're Looking For**

* Does it work properly?  
* Is the code clean and organized?  
* Is the UI easy to use?  
* Can you handle nested JSON data?

That's it. Keep it simple and functional.