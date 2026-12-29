import type { NextApiRequest, NextApiResponse } from "next";

type responseItemType = {
  id: string;
  name: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
): Promise<NextApiResponse<responseItemType[]> | void> {
  const url = "https://www.usemodernfullstack.dev/api/v1/users";
  try {
    const response = await fetch(url);
    const data = (await response.json()) as responseItemType[];
    const names = data.map((item) => ({ id: item.id, name: item.name }));
    return res.status(200).json(names);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch" });
  }
}
