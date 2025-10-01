import { Button } from "@/components/ui/button";

import { VectorStoreEmptyIcon, VectorStoreIcon } from "@/components/ui/icons";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TabTitle } from "@/components/ui/typography";
import React, { useState } from "react";
import { CreateVectorStore } from "./create-vector-store";

export const VectorStoreEmpty = () => {
  const [openCreate, setOpenCreate] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4 text-center absolute top-1/2 -translate-y-1/2 right-1/2 translate-x-1/2">
      <VectorStoreEmptyIcon className="w-32" />
      <div className="flex flex-col gap-1.5">
        <TabTitle>Looks like it’s empty!</TabTitle>
        <p className="text-sm text-text-sub-text-dark-2 ">
          There is no vector store
        </p>
      </div>
      <Button
        onClick={() => {
          setOpenCreate(!openCreate);
        }}
        variant={"primary"}
      >
        Create vector store <VectorStoreIcon className="w-4 h-4" color="#fff" />
      </Button>

      <CreateVectorStore open={openCreate} setOpen={setOpenCreate} />
    </div>
  );
};
