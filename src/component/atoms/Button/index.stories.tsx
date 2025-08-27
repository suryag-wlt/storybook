import type { Meta, StoryObj } from "@storybook/react-vite";

import { fn } from "storybook/test";
import { WltCutoffButton } from ".";

const meta: Meta<typeof WltCutoffButton> = {
  title: "Components/Forms/Button",
  component: WltCutoffButton,
  tags: ["autodocs"],
  args: {
    onClick: fn(),
  },
  argTypes: {
    backgroundColor: { control: "color" },
  },
};

export default meta;
type Story = StoryObj<typeof WltCutoffButton>;

export const CreateOffer: Story = {
  args: {
    label: "Create Offer",
    className: "create-offer-button",
    backgroundColor:"red"

  },
};

export const SendCoupon: Story = {
  args: {
    label: "Send Coupon",
    className: "send_coupon",
  },
};

export const Save: Story = {
  args: {
    label: "Save",
    className: "save-button",
  },
};

export const Cancel: Story = {
  args: {
    label: "Cancel",
    className: "cancel-button",
  },
};

export const SendIcon: Story = {
  args: {
    label: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_1733_4250)">
          <path
            d="M22.1669 13.7964L9.33352 14.0204"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22.1667 13.7963L6.54906 21.6545L9.33336 14.0203L6.28433 6.48786L22.1667 13.7963Z"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
        <defs>
          <clipPath id="clip0_1733_4250">
            <rect width="28" height="28" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
    className: "send-icon",
  },
};

export const EditIcon: Story = {
  args: {
    label:(
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4.23544 15.7644H5.40897L13.459 7.71436L12.2854 6.54083L4.23544 14.5908V15.7644ZM2.58838 17.4114V13.9114L13.459 3.06142C13.6237 2.91044 13.8055 2.79377 14.0046 2.71142C14.2036 2.62907 14.4129 2.58789 14.6325 2.58789C14.8521 2.58789 15.0648 2.62907 15.2707 2.71142C15.4766 2.79377 15.655 2.9173 15.806 3.08201L16.9384 4.23495C17.1031 4.38593 17.2232 4.56436 17.2987 4.77024C17.3742 4.97613 17.4119 5.18201 17.4119 5.38789C17.4119 5.6075 17.3742 5.81681 17.2987 6.01583C17.2232 6.21485 17.1031 6.39671 16.9384 6.56142L6.08838 17.4114H2.58838ZM12.8619 7.13789L12.2854 6.54083L13.459 7.71436L12.8619 7.13789Z"
          fill="white"
        />
      </svg>
    ),
    className: "edit-icon",
  },
};

export const EditIconText: Story = {
  args: {
    className: "edit-icon-text",
    label: (
      <>
        <span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.11776 15.6472H5.29129L13.3413 7.59717L12.1678 6.42364L4.11776 14.4736V15.6472ZM2.4707 17.2942V13.7942L13.3413 2.94423C13.506 2.79325 13.6879 2.67659 13.8869 2.59423C14.0859 2.51188 14.2952 2.4707 14.5148 2.4707C14.7344 2.4707 14.9472 2.51188 15.1531 2.59423C15.3589 2.67659 15.5374 2.80011 15.6884 2.96482L16.8207 4.11776C16.9854 4.26874 17.1055 4.44717 17.181 4.65306C17.2565 4.85894 17.2942 5.06482 17.2942 5.2707C17.2942 5.49031 17.2565 5.69962 17.181 5.89864C17.1055 6.09766 16.9854 6.27953 16.8207 6.44423L5.9707 17.2942H2.4707ZM12.7442 7.0207L12.1678 6.42364L13.3413 7.59717L12.7442 7.0207Z"
              fill="#EBA928"
            />
          </svg>
        </span>
          Edit
      </>
    ),
  },
};

export const AddNewBranchBadge: Story = {
  args: {
    label:(
      <>
        Newly Added Branches <span className="badge">12</span>
      </>
    ),
    className: "new-add-branche-badge",
  },
};

export const IgnoredBrandOffers: Story = {
  args: {
    label: "Ignored Brand Offers",
    className: "ignored-brand-offer",
  },
};
